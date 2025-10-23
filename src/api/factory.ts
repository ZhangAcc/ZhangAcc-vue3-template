import { createAlova } from 'alova';
import VueHook from 'alova/vue';
import { axiosRequestAdapter } from '@alova/adapter-axios';
import { createErrorMsg } from './helper';
import type { AxiosResponse } from 'axios';
import type { RequestResult } from '#/Request.d.ts';
import { RESPONSE_CODE } from './enum/enum';


const timeout = 60 * 1000;

/**
 *
 * @description
 * 创建 API 请求的基础 URL。
 * 如果环境是开发环境，并且 VITE_OPEN_PROXY 标志设置为 'true'，
 * 则返回 '/proxy/'。否则，返回 VITE_APP_API_BASEURL 的值。
 * @returns API 请求的基础 URL。
 */
export function createBaseURL(baseUrl: string) {
  let requestBaseUrl;
  if (import.meta.env.DEV && import.meta.env.VITE_OPEN_PROXY === 'true') {
    const url = new URL(baseUrl);
    const pathname = url.pathname;
    requestBaseUrl = `${pathname}/proxy/`;
  }
  else {
    requestBaseUrl = baseUrl;
  }
  return requestBaseUrl;
}



/**
 * 创建请求实例
 * @param baseUrl 基础URL
 * @returns 请求实例
 */
export function createRequest(baseUrl: string) {
  // 创建alova实例
  const alovaInstance = createAlova({
    statesHook: VueHook,
    baseURL: baseUrl,
    requestAdapter: axiosRequestAdapter(),
    timeout,
    /**
   * @description 请求拦截
   */
    beforeRequest: () => { },
    /**
    * @description 响应拦截
    */
    responded: {
      onSuccess: async (response: AxiosResponse<RequestResult>) => {
        const isBlob = response.config?.responseType === 'blob';
        if (isBlob) {
          return Promise.resolve(response);
        }

        const data = response.data;
        // 基于code判断逻辑
        const { code } = data;
        switch (code) {
          case RESPONSE_CODE.SUCCESS:
            return Promise.resolve(data);
          case RESPONSE_CODE.ERROR:
            return Promise.reject(data);
          default:
            return Promise.reject(data);
        }

      },
      /**
       * @description 网络失败的响应
       */
      onError: (err: string) => {
        createErrorMsg(err);
        return Promise.reject(err);
      },
    }
  })
  return alovaInstance;
}
