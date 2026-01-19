import axios from 'axios';
import JSONbig from 'json-bigint';

const http = axios.create({
  baseURL: '/api',
  timeout: 15000,
  transformResponse: [
    (data) => {
      if (!data || typeof data !== 'string') {
        return data;
      }
      try {
        return JSONbig({ storeAsString: true }).parse(data);
      } catch (error) {
        return data;
      }
    }
  ]
});

export default http;
