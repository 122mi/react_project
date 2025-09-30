const Login=() => {
    return(
        <div className="login-container">
            <h1>Login</h1>
            <div className="login-logo">
              <img src="https://img11.360buyimg.com/imagetools/jfs/t1/208033/33/25373/34777/649c1787F87000901/809998c899989998.png" alt="京东logo" />
            </div>
            <div className="login-box">
              <div className="login-sm">
                <h3>京东APP扫码登录</h3>
                <p>打开京东APP点左上角扫一扫<a href="#">查看教程</a></p>
                <img src="https://img10.360buyimg.com/imagetools/jfs/t1/199777/12/25601/107777/649c1788F90000901/909998c899989998.png" alt="登录二维码" />
              </div>
              <div className="login-tab">
                <ul>
                  <li className="active">密码登录</li>
                  <li>短信登录</li>
                </ul>
                <form>
                  <input type="text" placeholder="邮箱/用户名/手机号"/>
                  <input type="password" placeholder="密码"/>
                  <button type="submit">登录</button>
                  <div className="other-login">
                    <a href="#">忘记密码</a>
                    <a href="#" className="wechat">微信登录</a>
                    <a href="#" className="qq">QQ登录</a>
                    <a href="#">立即注册</a>
                  </div>
                </form>
              </div>
            </div>
            <div>
              <p>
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
              <p>Copyright © 2004 - 2025 京东JD.com 版权所有</p>
            </div>
        </div>
    )
};
export default Login;