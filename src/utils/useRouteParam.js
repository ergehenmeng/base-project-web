import router from '@/router';
import useParamStore from '@/store/param';

const store = useParamStore();

const getKey = (target) => {
  return target.name || target.path;
};
/**
 * 通用跳转方法
 *
 * @param location
 * @param params
 * @param replace
 */
export const navigate = async (location, params, replace = false) => {
  const target = router.resolve(location);
  const key = getKey(target);
  store.setParam(key, params);
  return replace ? router.replace(location) : router.push(location);
};
/**
 * push 跳转
 *
 * @param location
 * @param params
 */
export const pushRouter = (location, params = {}) => {
  return navigate(location, params);
};
/**
 * replace 跳转
 *
 * @param location
 * @param params
 */
export const replaceRouter = (location, params = {}) => {
  return navigate(location, params, true);
};

/**
 * 查询缓存参数
 * @returns {*}
 */
export const getParam = () => {
  return store.getParam(getKey(router.currentRoute.value));
};
