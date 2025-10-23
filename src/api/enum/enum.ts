export enum RESPONSE_CODE {
  /**
   * @description 成功
   */
  SUCCESS = 0,
  /**
   * @description 失败
   */
  ERROR = 1,
  /**
   * @description 未授权
   */
  UNAUTHORIZED = 401,
  /**
   * @description 禁止访问
   */
  FORBIDDEN = 403,
  /**
   * @description 未找到
   */
  NOT_FOUND = 404,
  /**
   * @description 方法不允许
   */
  METHOD_NOT_ALLOWED = 405,
  /**
   * @description 请求过多
   */
  TOO_MANY_REQUESTS = 429,
  /**
   * @description 内部服务器错误
   */
  INTERNAL_SERVER_ERROR = 500,
  /**
   * @description 服务不可用
   */
  SERVICE_UNAVAILABLE = 503,
  /**
   * @description 网关超时
   */
  GATEWAY_TIMEOUT = 504,
  /**
   * @description 未知错误
   */
  UNKNOWN_ERROR = 9999,
}
