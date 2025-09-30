// 发送获取验证码
import axios from "axios";
export function sendCode(phone) {
  return axios({
    url: "/login/digits",
    method: "post",
    data: {
      phone,
    },
  });
}
