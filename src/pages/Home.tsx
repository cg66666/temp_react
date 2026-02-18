/*
 * @Description: file content
 * @Author: cg
 * @Date: 2026-02-18 01:12:37
 * @LastEditors: cg
 * @LastEditTime: 2026-02-18 11:33:10
 */
import React from "react";
import { Link } from "react-router-dom";

const Home: React.FC = () => {
  return (
    <div style={{ padding: "2rem" }}>
      <h1>首页</h1>
      <p>欢迎来到首页！这是一个使用数据驱动路由配置的示例页面。</p>
      <div style={{ marginTop: "1rem" }}>
        <Link to="/about" style={{ color: "#007acc", textDecoration: "none" }}>
          前往关于页面 →
        </Link>
      </div>
    </div>
  );
};

export default Home;
