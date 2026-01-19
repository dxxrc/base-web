<template>
  <div class="page">
    <el-card class="card" shadow="never">
      <div slot="header">示例条目 - 增删改查</div>
      <el-form :inline="true" size="small" label-width="90px">
        <el-form-item label="名称">
          <el-input v-model="query.name" placeholder="名称" clearable />
        </el-form-item>
        <el-form-item label="状态">
          <el-select v-model="query.status" placeholder="状态" clearable style="width: 140px">
            <el-option label="启用" :value="1" />
            <el-option label="禁用" :value="0" />
          </el-select>
        </el-form-item>
        <el-form-item label="描述">
          <el-input v-model="query.description" placeholder="描述" clearable />
        </el-form-item>
      </el-form>
      <div class="actions">
        <el-button type="primary" size="small" @click="fetchPage">分页查询</el-button>
        <el-button size="small" @click="listAll">查询全部</el-button>
        <el-button type="success" size="small" @click="openCreate">新增</el-button>
        <el-button size="small" @click="fillRandomData">一键填充数据</el-button>
        <el-upload
          class="inline-block"
          :show-file-list="false"
          :http-request="handleImport"
        >
          <el-button size="small">导入</el-button>
        </el-upload>
        <el-button size="small" @click="exportData">导出</el-button>
      </div>
    </el-card>

    <el-card class="card" shadow="never">
      <div slot="header">列表</div>
      <el-table :data="tableData" v-loading="loading" border @row-click="onRowClick">
        <el-table-column prop="id" label="ID" width="90" />
        <el-table-column prop="name" label="名称" min-width="140" />
        <el-table-column prop="description" label="描述" min-width="180" />
        <el-table-column prop="status" label="状态" width="90" />
        <el-table-column prop="version" label="版本" width="110" />
        <el-table-column prop="createTime" label="创建时间" min-width="160" />
        <el-table-column prop="updateTime" label="更新时间" min-width="160" />
        <el-table-column label="操作" width="160">
          <template slot-scope="scope">
            <el-button type="text" size="small" @click="openUpdate(scope.row)">编辑</el-button>
            <el-button type="text" size="small" @click="deleteRow(scope.row)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
      <div class="pagination">
        <el-pagination
          :current-page="page.pageNum"
          :page-size="page.pageSize"
          :total="total"
          :page-sizes="[10, 20, 50, 100]"
          layout="total, sizes, prev, pager, next"
          @current-change="handlePageChange"
          @size-change="handleSizeChange"
        />
      </div>
    </el-card>

    <el-card class="card" shadow="never">
      <div slot="header">其他操作</div>
      <el-form :inline="true" size="small" label-width="90px">
        <el-form-item label="按ID查询">
          <el-input v-model="getByIdId" placeholder="ID" style="width: 140px" />
          <el-button type="primary" size="small" @click="getById">查询</el-button>
        </el-form-item>
        <el-form-item label="按ID删除">
          <el-input v-model="deleteId" placeholder="ID" style="width: 140px" />
          <el-button type="danger" size="small" @click="deleteById">删除</el-button>
        </el-form-item>
      </el-form>
    </el-card>

    <el-card class="card" shadow="never">
      <div slot="header">最新响应</div>
      <el-input type="textarea" :rows="12" v-model="responseText" readonly />
    </el-card>

    <el-dialog :title="dialogTitle" :visible.sync="dialogVisible" width="520px">
      <el-form label-width="110px" size="small">
        <el-form-item label="ID">
          <el-input v-model="form.id" :disabled="dialogMode === 'create'" />
        </el-form-item>
        <el-form-item label="名称">
          <el-input v-model="form.name" />
        </el-form-item>
        <el-form-item label="描述">
          <el-input v-model="form.description" />
        </el-form-item>
        <el-form-item label="状态">
          <el-select v-model="form.status" placeholder="状态" style="width: 100%">
            <el-option label="启用" :value="1" />
            <el-option label="禁用" :value="0" />
          </el-select>
        </el-form-item>
        <el-form-item label="版本">
          <el-input v-model="form.version" />
        </el-form-item>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button size="small" @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" size="small" @click="submitForm">提交</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
import http from '../api/http';

export default {
  name: 'SampleItemPage',
  data() {
    return {
      query: {
        name: '',
        status: null,
        description: ''
      },
      page: {
        pageNum: 1,
        pageSize: 10
      },
      tableData: [],
      total: 0,
      loading: false,
      responseText: '',
      dialogVisible: false,
      dialogMode: 'create',
      form: {
        id: '',
        name: '',
        description: '',
        status: 1,
        version: ''
      },
      getByIdId: '',
      deleteId: '',
      selectedRow: null
    };
  },
  computed: {
    dialogTitle() {
      return this.dialogMode === 'create' ? '新增条目' : '更新条目';
    }
  },
  methods: {
    setResponse(payload) {
      this.responseText = JSON.stringify(payload, null, 2);
    },
    async fetchPage() {
      this.loading = true;
      try {
        const payload = {
          page: { ...this.page },
          dto: { ...this.query }
        };
        const resp = await http.post('/sample-items/list', payload);
        const body = resp.data;
        this.setResponse(body);
        if (body && body.data) {
          this.tableData = body.data.list || [];
          this.total = body.data.total || 0;
          this.page.pageNum = body.data.pageNum || this.page.pageNum;
          this.page.pageSize = body.data.pageSize || this.page.pageSize;
        }
      } catch (error) {
        this.setResponse({ error: error.message });
      } finally {
        this.loading = false;
      }
    },
    async listAll() {
      this.loading = true;
      try {
        const resp = await http.post('/sample-items/listAll', { ...this.query });
        const body = resp.data;
        this.setResponse(body);
        if (body && body.data) {
          this.tableData = body.data;
          this.total = body.data.length || 0;
          this.page.pageNum = 1;
        }
      } catch (error) {
        this.setResponse({ error: error.message });
      } finally {
        this.loading = false;
      }
    },
    async getById() {
      if (!this.getByIdId) {
        this.$message.warning('请输入ID。');
        return;
      }
      try {
        const resp = await http.post('/sample-items/getById', { id: this.getByIdId });
        this.setResponse(resp.data);
      } catch (error) {
        this.setResponse({ error: error.message });
      }
    },
    openCreate() {
      this.dialogMode = 'create';
      this.form = {
        id: '',
        name: '',
        description: '',
        status: 1,
        version: ''
      };
      this.dialogVisible = true;
    },
    openUpdate(row) {
      const source = row || this.selectedRow;
      if (!source) {
        this.$message.warning('请先选择一条记录。');
        return;
      }
      this.dialogMode = 'update';
      this.form = {
        id: source.id,
        name: source.name,
        description: source.description,
        status: source.status,
        version: source.version
      };
      this.dialogVisible = true;
    },
    async submitForm() {
      const endpoint = this.dialogMode === 'create' ? '/sample-items/insert' : '/sample-items/update';
      try {
        const resp = await http.post(endpoint, { ...this.form });
        this.setResponse(resp.data);
        this.dialogVisible = false;
        await this.fetchPage();
      } catch (error) {
        this.setResponse({ error: error.message });
      }
    },
    async deleteById() {
      if (!this.deleteId) {
        this.$message.warning('请输入ID。');
        return;
      }
      try {
        const resp = await http.post('/sample-items/delete', { id: this.deleteId });
        this.setResponse(resp.data);
        await this.fetchPage();
      } catch (error) {
        this.setResponse({ error: error.message });
      }
    },
    async deleteRow(row) {
      try {
        await this.$confirm('确认删除该条目？', '确认', { type: 'warning' });
        const resp = await http.post('/sample-items/delete', { id: row.id });
        this.setResponse(resp.data);
        await this.fetchPage();
      } catch (error) {
        if (error && error !== 'cancel') {
          this.setResponse({ error: error.message || '删除已取消。' });
        }
      }
    },
    async exportData() {
      try {
        const payload = { ...this.query };
        const resp = await http.post('/sample-items/export', payload, { responseType: 'blob' });
        const blob = new Blob([resp.data], { type: 'application/octet-stream' });
        const url = window.URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = 'sample-items.xlsx';
        link.click();
        window.URL.revokeObjectURL(url);
        this.setResponse({ message: '已开始导出。' });
      } catch (error) {
        this.setResponse({ error: error.message });
      }
    },
    async handleImport(option) {
      const formData = new FormData();
      formData.append('file', option.file);
      try {
        const resp = await http.post('/sample-items/import', formData, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
        this.setResponse(resp.data);
        option.onSuccess(resp.data);
        await this.fetchPage();
      } catch (error) {
        this.setResponse({ error: error.message });
        option.onError(error);
      }
    },
    handlePageChange(pageNum) {
      this.page.pageNum = pageNum;
      this.fetchPage();
    },
    handleSizeChange(pageSize) {
      this.page.pageSize = pageSize;
      this.page.pageNum = 1;
      this.fetchPage();
    },
    onRowClick(row) {
      this.selectedRow = row;
    },
    fillRandomData() {
      const random = (len) =>
        Math.random().toString(36).slice(2, 2 + len);
      this.dialogMode = 'create';
      this.form = {
        id: '',
        name: `条目-${random(6)}`,
        description: `随机描述-${random(10)}`,
        status: Math.random() > 0.5 ? 1 : 0,
        version: Math.floor(Math.random() * 1000)
      };
      this.dialogVisible = true;
    }
  },
  mounted() {
    this.fetchPage();
  }
};
</script>

<style scoped>
.page {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.card {
  border-radius: 6px;
}

.actions {
  margin-top: 8px;
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.inline-block {
  display: inline-block;
}

.pagination {
  margin-top: 12px;
  display: flex;
  justify-content: flex-end;
}
</style>
