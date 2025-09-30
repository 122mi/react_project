import React from "react";
console.log("home加载了");
export default function Home(props) {
	console.log(props);
	return (
		<div>
			<h1>欢迎回家</h1>
			<p>登陆时间:</p>
			<div></div>
			<br />
			<div></div>
			<>
				<a href="http://www.baidu.com">百度官方</a>
				<br />
				<a href="http://atguigu.com">硅谷官方</a>
			</>
		</div>
	);
}
