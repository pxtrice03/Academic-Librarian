import{ type ReactNode, cloneElement } from "react";

interface TruncateTitleProps {
    title: string;
    onHover?: () => ReactNode;
};

const TruncateTitle = ({ title, onHover }: TruncateTitleProps) => {
    const onHoverElement = () => {};
    return (
        <p 
            className="rounded-btn bg-muted/10 px-3 py-2 mt-3 text-sm border-2 border-line font-bold capitalize"
            onHover={onHoverElement}
        >
            {title}
        </p>
    );
}

export default TruncateTitle;