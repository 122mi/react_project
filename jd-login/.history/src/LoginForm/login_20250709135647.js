import { useState } from "react";
import "./login.scss"
const Login=() => {
  const [loginType,setLoginType] = useState("password");
  const [formData,setFormData] = useState({
    account:"",
    phone:"",
    password:"",
    code:""
  });
  // 表单错误提示
  const [errors, setErrors] = useState({
    phone: "",
  });
  const [showError, setShowError] = useState(false);
  const [countDown,setCountDown] = useState(0); // 倒计时
  const [isCounting,setIsCounting] = useState(false); // 判断是否正在倒计时
  // 密码登录和短信登录切换，触发更新输入框 
  const handleTabChange = (type) => {
    setLoginType(type);
    setFormData({
      account:"",
      phone:"",
      password:"",
      code:""
    });
    setCountDown(0);
    setIsCounting(false);
    setErrors({ phone: "" });
    setShowError(false);
  }
// 处理表单输入变化，并将每个字段的值更新到formData中，展开data为键值对，name是属性，value是新的对应值
  const handleInputChange = (e) => {
    const {name,value} = e.target;
    setFormData((data) =>({
      ...data,
      [name]:value
    }));
    // 短信登录验证手机号
    if (name === "phone"&&showError) {
      validatePhone(value);
    }
  }
  // 验证手机号格式
  const validatePhone = (value) => {
    const phoneRegex = /^1\d{10}$/; // 验证11位数字，以1开头
    // 验证手机号格式
    if (!phoneRegex.test(value)) {
      setErrors((prev) => ({ ...prev, phone: "请输入有效的11位手机号" }));
    } else {
      setErrors((prev) => ({ ...prev, phone: "" }));
    }
  };
  // 获取验证码，设置倒数60s，setInterval定时器，每1000ms执行一次回调函数
  const handleGetCode = () => {
    // 验证手机号
    validatePhone(formData.phone);
    if (errors.phone) {
      showError(true);
      return; // 存在错误，不继续执行
    }
    setCountDown(60);
    setIsCounting(true);
    setShowError(false);
    const timer=setInterval(() => {
      setCountDown((prev) => {
        // 倒计时到达1s，停止倒计时，清除定时器
        if(prev === 1){
          setIsCounting(false);
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    },1000);
  }
    return(
        <div className="login-container">
            <div className="login-logo">
              <img src="https://misc.360buyimg.com/lib/img/e/logo-201305-b.png" alt="京东logo" />
            </div>

            <div className="login-box">
              <div className="login-sm">
                <h3>京东APP扫码登录</h3>
                <p>打开京东APP点左上角扫一扫<a href="#">  查看教程</a></p>
                <img src="https://qr.m.jd.com/show?appid=133&size=147&t=1751968767818" alt="登录二维码" />
              </div>

              <div className="login-tab">
                <div className="tab-header">
                  {/* 插入动态三元表达式到字符串，判断是否激活该标签 */}
                  <span className={`tab-item ${loginType === "password" ? "active" : ""}`}
                  onClick={()=>handleTabChange("password")}>
                  密码登录
                  </span>
                  <span className={`tab-item ${loginType === "sms" ? "active" : ""}`}
                  onClick={()=>handleTabChange("sms")}>
                  短信登录
                  </span>
                </div>

                <form className="login-form">
                  {loginType === "password" ? (
                    <>
                      <input 
                        type="text"
                        name="accout" 
                        placeholder="邮箱/用户名/手机号"
                        value={formData.account}
                        onChange={handleInputChange}
                        className="form-input"
                      />
                      <input 
                        type="password" 
                        name="password"
                        placeholder="密码" 
                        value={formData.password}
                        onChange={handleInputChange}
                        className="form-input"
                      />
                    </>
                  ) : (
                    <>
                    <input 
                        type="text"
                        name="phone"
                        placeholder="请输入手机号"
                        value={formData.phone}
                        onChange={handleInputChange}
                        className="form-input"
                      />
                      {/* 手机号错误提示,errors.phone有值说明phone错误，渲染div提示 */}
                      {/* {errors.phone && (
                        <div className="error-message">{errors.phone}</div>
                      )} */}
                      {showError && (
                        <div className="error-message">
                          <i className="fa fa-exclamation-circle mr-1"></i>
                          {errors.phone}
                        </div>
                      )}
                      <div className="sms-input">
                        <input 
                          type="text"
                          name="code"
                          placeholder="请输入验证码"
                          value={formData.code}
                          onChange={handleInputChange}
                          className="form-input"
                        />
                        <button 
                          type="button" 
                          className="form-button"
                          onClick={handleGetCode}
                          // 根据倒计时状态，切换按钮文案和禁用状态
                          disabled={isCounting || !formData.phone.trim()}
                        >
                          {isCounting ? `${countDown}s后重新获取` : '获取验证码'}
                        </button>
                      </div>
                    </>
                  )}

                  <button type="submit" className="login-button">登录</button>
                  <div className="other-login">
                    <a href="#" className="link">微信登录</a> |
                    <a href="#" className="link">QQ登录</a> |
                    <a href="#" className="link">忘记密码</a> |
                    <a href="#" className="link">立即注册</a>
                  </div>
                </form>
              </div>
            </div>

            <div className="login-footer">
              <p className="footer-links">
                <a href="#">关于我们</a> |
                <a href="#">联系我们</a> |
                <a href="#">人才招聘</a> |
                <a href="#">商家入驻</a> |
                <a href="#">广告服务</a> |
                <a href="#">手机京东</a> |
                <a href="#">友情链接</a> |
                <a href="#">销售联盟</a> |
                <a href="#">京东社区</a> |
                <a href="#">京东公益</a>
              </p>
              <p className="copyright">
                Copyright © 2004-2025 京东JD.com 版权所有
              </p>
            </div>
        </div>
    )
};
export default Login;