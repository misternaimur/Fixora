"use client";

import * as React from "react";
import { Eye, EyeOff, Lock } from "lucide-react";
import { cn } from "@/lib/utils";
import { Input, type InputProps } from "@/components/ui/input";

export interface PasswordInputProps extends Omit<InputProps, "type"> {
	showLabel?: string;
	hideLabel?: string;
}

const PasswordInput = React.forwardRef<HTMLInputElement, PasswordInputProps>(
	(
		{
			className,
			showLabel = "Show password",
			hideLabel = "Hide password",
			...props
		},
		ref
	) => {
		const [visible, setVisible] = React.useState(false);

		return (
			<div className="relative">
				<Lock
					className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-neutral-400"
					aria-hidden="true"
				/>
				<Input
					ref={ref}
					type={visible ? "text" : "password"}
					className={cn(
						"h-11 rounded-lg border-[#E7E5E4] bg-white pr-11 pl-10 text-sm text-[#141414] placeholder:text-neutral-400 focus-visible:border-[#D97706] focus-visible:ring-2 focus-visible:ring-[#D97706]/15",
						className
					)}
					{...props}
				/>
				<button
					type="button"
					onClick={() => setVisible((prev) => !prev)}
					aria-label={visible ? hideLabel : showLabel}
					className="absolute top-1/2 right-2.5 inline-flex size-7 -translate-y-1/2 cursor-pointer items-center justify-center rounded-md text-neutral-400 transition-colors hover:bg-neutral-100 hover:text-neutral-700 focus-visible:ring-2 focus-visible:ring-[#B45309]/35 focus-visible:outline-none"
				>
					{visible ? (
						<EyeOff className="size-4" />
					) : (
						<Eye className="size-4" />
					)}
				</button>
			</div>
		);
	}
);
PasswordInput.displayName = "PasswordInput";

export { PasswordInput };
