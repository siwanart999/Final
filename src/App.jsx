import { useState } from 'react'
import { BrowserRouter, NavLink, Route, Routes } from 'react-router-dom'
import { Layout, Typography } from 'antd'
import Home from './pages/Home'
import Calculate from './pages/Calculate'
import FetchApi from './pages/FetchApi'
import NotFound from './pages/NotFound'
import './App.css'

const { Header, Content, Footer } = Layout
const { Text } = Typography

function App() {
  const [sellingPrice, setSellingPrice] = useState(0)
  const [costPrice, setCostPrice] = useState(0)
  const [result, setResult] = useState(0)

  return (
    <BrowserRouter>
      <Layout className="app-shell">
        <Header className="app-header">
          <div className="brand">Profit & Loss Studio</div>
          <nav className="app-nav">
            <NavLink className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')} to="/">
              Home
            </NavLink>
            <NavLink className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')} to="/calculate">
              Calculate
            </NavLink>
            <NavLink className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')} to="/products">
              Products
            </NavLink>
          </nav>
        </Header>

        <Content className="app-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route
              path="/calculate"
              element={
                <Calculate
                  sellingPrice={sellingPrice}
                  costPrice={costPrice}
                  result={result}
                  setSellingPrice={setSellingPrice}
                  setCostPrice={setCostPrice}
                  setResult={setResult}
                />
              }
            />
            <Route path="/products" element={<FetchApi />} />
            <Route path="/not-found" element={<NotFound />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Content>

        <Footer className="app-footer">
          <Text>Responsive React Router demo with profit/loss calculation</Text>
        </Footer>
      </Layout>
    </BrowserRouter>
  )
}

export default App
