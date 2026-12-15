import './App.css'
import { PageLoading } from '@adminui-dev/antd-layout'
import { AntdRouterProvider } from '@adminui-dev/antd-router'
import { router } from "./router/routes"
import "nprogress/nprogress.css"

function App() {
  return (
    <>
      <AntdRouterProvider router={ router } fallback={<PageLoading />} />
    </>
  )
}

export default App
