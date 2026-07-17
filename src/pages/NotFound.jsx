import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button, Result } from 'antd'

function NotFound() {
  const navigate = useNavigate()

  useEffect(() => {
    const timer = window.setTimeout(() => {
      navigate('/')
    }, 3000)

    return () => window.clearTimeout(timer)
  }, [navigate])

  return (
    <div className="page">
      <Result
        status="404"
        title="Page not found 404"
        subTitle="จะกลับไปหน้า Home ภายใน 3 วินาที"
        extra={
          <Button type="primary" onClick={() => navigate('/')}>
            กลับหน้า Home
          </Button>
        }
      />
    </div>
  )
}

export default NotFound
