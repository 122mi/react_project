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
  const [countDown,setCountDown] = useState(0);
  const [isCounting,setIsCounting] = useState(false);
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
  }

  const handleInputChange = (e) => {
    const {name,value} = e.target;
    setFormData((data) =>({
      ...data,
      [name]:value
    }));
  }
  const handleGetCode = () => {
    if(formData.phone.trim()){
      alert("先输入手机号");
      return;
    }
    setCountDown(60);
    setIsCounting(true);
    const timer=setInterval(() => {
      setCountDown((prev) => {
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
                <a href="#about">关于我们</a> |
                <a href="#contact">联系我们</a> |
                <a href="#recruit">人才招聘</a> |
                <a href="#merchant">商家入驻</a> |
                <a href="#ad">广告服务</a> |
                <a href="#app">手机京东</a> |
                <a href="#link">友情链接</a> |
                <a href="#sale">销售联盟</a> |
                <a href="#community">京东社区</a> |
                <a href="#public">京东公益</a>
              </p>
              <p className="copyright">
                Copyright © 2004-2025 京东JD.com 版权所有
              </p>
            </div>
        </div>
    )
};
export default Login;