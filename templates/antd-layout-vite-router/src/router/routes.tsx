import { LazyPage } from "@adminui-dev/antd-layout"
import { redirect } from "react-router"
import { createAntdBrowserRouter } from "@adminui-dev/antd-router";
import type { AntdRouteObject } from "@adminui-dev/antd-router";
import { DashboardOutlined, SmileOutlined,BlockOutlined,CarryOutOutlined,ProductOutlined,DesktopOutlined,CodeOutlined,SettingOutlined } from "@ant-design/icons"
import { getAccessToken, authStore,type AppUser } from "./auth"
const DashboardLayout = LazyPage(()=>import("@/layouts"))
const LoginPage = LazyPage(()=>import("@/pages/login"))
const ConfigPage = LazyPage(()=>import("@/pages/system/config"))
const LogsPage = LazyPage(()=>import("@/pages/system/logs"))
const OrderPage = LazyPage(()=>import("@/pages/transaction/order"))
const ProductPage = LazyPage(()=>import("@/pages/transaction/product"))
const WelcomePage = LazyPage(()=>import("@/pages/welcome"))
const NotFound = LazyPage(()=>import("@/pages/404"))
const AccessFound = LazyPage(()=>import("@/pages/403"))

/**
 * global router data
 * standard react-router solution
 * reference: https://reactrouter.com/start/data/routing
 *
 */
const routes:AntdRouteObject[] = [
    { path:"/",
      Component:DashboardLayout,
      handle:{ antdLayout:true, label:'Dashboard', icon:<DashboardOutlined />},
      children:[
        { index:true, loader:()=>redirect("./welcome") },
        { path:"welcome", Component:WelcomePage, handle:{icon:<SmileOutlined  /> }},
        { path:"system", handle:{ icon:<DesktopOutlined/>}, children:[
            { index:true, loader:()=>redirect("./config") },
            { path:"config", Component:ConfigPage, handle:{icon:<SettingOutlined />,permissions:['setting:admin'] }},
            { path:"logs", Component:LogsPage, handle:{icon:<CodeOutlined /> }}
        ]},
        { path:"transaction", handle:{ icon:<BlockOutlined />}, children:[
            { index:true, loader:()=>redirect("./order") },
            { path:"order", Component:OrderPage, handle:{ icon:<CarryOutOutlined />, permissions:['order:list'] } },
            { path:"product", Component:ProductPage, handle:{ icon:<ProductOutlined />,permissions:['product:create','product:delete'] }}
        ]
      }
    ]
  },
  { path:"/login", Component:LoginPage },
  { path:"/403", Component:AccessFound },
  { path:"*", Component:NotFound }
]

export const router = createAntdBrowserRouter<AppUser>(routes, {
  auth: {
    authStore,
    getToken: () => getAccessToken(),
    loginPath: "/login",
    forbiddenPath: "/403",
  },
  basename: "/",
});
