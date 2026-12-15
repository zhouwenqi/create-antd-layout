import { BrandPopoverPanel, UserPopoverPanel } from "@/components/PopoverPanel"
import { ThemeButton } from "@/components/ThemeButton"
import { AntdLayout } from "@adminui-dev/antd-layout"
import { layoutConfig } from "./layout.config"
import { AntdRouterContext,useAuth } from "@adminui-dev/antd-router"
import { useContext } from "react"
import type { AppUser } from "@/router/auth"

/**
 * =========
 *  layout
 * =========
 * The most essential component
 *
 * @returns
 */
export default function layout(){
    const { userInfo } = layoutConfig
    const routerContext = useContext(AntdRouterContext);
    if (!routerContext) {
        throw new Error("Missing AntdRouterProvider");
    }

    const { user } = useAuth<AppUser>(routerContext.authStore);
    if (! user || ! userInfo ) {
        return(
            <></>
        )
    }
    
    const config = {
        ...layoutConfig,
        userInfo:{
            ...userInfo,
            ...user,
            uid:user.username,
            title:user.email || userInfo.title
        }
    }


    return(
        <>
            <AntdLayout layoutConfig={config}>
                <AntdLayout.BrandPopoverContent>
                    <BrandPopoverPanel />
                </AntdLayout.BrandPopoverContent>
                <AntdLayout.AvatarPopoverContent>
                    <UserPopoverPanel />
                </AntdLayout.AvatarPopoverContent>
                <AntdLayout.HeaderToolbarExtra>
                    <ThemeButton />
                </AntdLayout.HeaderToolbarExtra>
            </AntdLayout>
        </>
    )
}
