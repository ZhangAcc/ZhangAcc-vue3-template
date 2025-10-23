import { message } from 'ant-design-vue';



/**
 * 创建错误消息并使用 `message.error` 函数显示。
 * @param msg - 要显示的错误消息。
 */
export function createErrorMsg(msg: string) {
  message.error(msg);
}



/**
 * 创建信息提示消息
 * @param msg 消息内容
 */
export function createInfoMsg(msg: string) {
  message.info(msg);
}
