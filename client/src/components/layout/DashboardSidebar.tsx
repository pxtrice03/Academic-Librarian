import { NavLink } from 'react-router';
import {
    ArrowLeft,
    Library,
    LogOut
} from 'lucide-react';
import { cn } from '@libs/utils';
import { APP_NAME } from '@libs/constants';
import type { NavGroup } from '@libs/navigation';
import { buttonVariants } from "@components/ui/Button";

type DashboardSidebarProps = {
    groups: NavGroup[]; // menu sections
    basePath: string; // link prefix (e.g. /e/my-establishment)
    title: string;
    backLink?: {
        to: string;
        label: string;
    };
    onNavigate?: () => void;
    onLogout?: () => void;
};

const DashboardSidebar = ({
    groups, // establishment nav links group
    basePath,
    title,
    backLink,
    onNavigate,
    onLogout
}: DashboardSidebarProps) => {
    return (
        <aside className="flex h-full flex-col justify-between oveflow-y-auto md:w-60 md:py-4 md:pl-4">
            <div>
                <NavLink
                    to="/"
                    className="hidden items-center gap-2 font-bold text-primary mb-2 md:flex"
                >
                    <Library className="size-6" /> {APP_NAME}
                </NavLink>

                {backLink && (
                    <NavLink
                        to={backLink.to}
                        onClick={onNavigate}
                        className="flex items-center gap-2 text-sm text-muted my-2 transition-colors duration-500 hover:text-primary"
                    >
                        <ArrowLeft className="size-4" /> {backLink.label}
                    </NavLink>
                )}

                <p className="text-center rounded-btn bg-muted/10 px-3 py-2 mt-3 text-sm border-2 border-line font-bold capitalize md:text-left">{title}</p>

                {/* current context : establishment */}
                <nav className="flex flex-col gap-6 mt-6">
                    {groups.map(({ title: groupTitle, items }) => (
                        <div key={groupTitle}>
                            {/* section title */}
                            <p className="px-3 text-xs font-bold uppercase tracking-wide text-primary">{groupTitle}</p>
                            <div className="mt-2 flex flex-col gap-1">
                                {items.map(({ path, label, icon: Icon }) => (
                                    <NavLink
                                        key={label}
                                        to={path ? `${basePath}/${path}` : basePath} // "" = index
                                        end // only active on exact URl
                                        onClick={onNavigate}
                                        className={({ isActive }) =>
                                        cn(
                                            "flex items-center gap-3 rounded-link px-3 py-2 my-0.5 text-sm font-medium transition-colors",
                                            isActive
                                                ? "bg-accent text-primary"
                                                : "text-muted-foreground duration-500 hover:bg-muted/10 hover:text-primary"
                                            )
                                        }
                                    >
                                        <Icon className="size-4 hidden md:flex" /> {label}
                                    </NavLink>
                                ))}
                            </div>
                        </div>
                    ))}
                </nav>
            </div>

            {/* disconnect */}
            <NavLink
                to="/"
                onClick={onLogout}
                className={cn(buttonVariants({ variant: "danger" }), "gap-3 px-3 mt-0.5")}
            >
                <LogOut className="size-4" /> Deconnexion
            </NavLink>
        </aside>
    );
};

export default DashboardSidebar;
