import { defineStore } from 'pinia';

const useParamStore = defineStore(
  'param',
  {
    state: () => ({
      paramsMap: {}
    }),
    actions: {
      // 设置参数
      setParam(key, params) {
        this.paramsMap[key] = params;
      },
      // 获取参数
      getParam(key) {
        return this.paramsMap[key] ?? {};
      },
      // 删除指定页面参数
      clearParam(key) {
        delete this.paramsMap[key];
      }
    }
  },
  { persist: true }
);
export default useParamStore;
