"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { track } from "@vercel/analytics";
import { FaPhone } from "react-icons/fa";
import { phoneNumber } from "@/constants/content";

const MobileContactBar = () => {
	const pathname = usePathname();

	if (pathname === "/contact-us") {
		return null;
	}

	return (
		<>
			<div
				className="h-[calc(4.5rem+env(safe-area-inset-bottom))] lg:hidden"
				aria-hidden="true"
			/>
			<div className="fixed inset-x-0 -bottom-px z-40 border-t border-border bg-page px-3 pt-2 pb-[calc(0.75rem+env(safe-area-inset-bottom))] shadow-card lg:hidden">
				<div className="mx-auto flex max-w-lg gap-3">
					<a
						href={`tel:${phoneNumber}`}
						aria-label={`Call Evergreen Grounds at ${phoneNumber}`}
						onClick={() =>
							track("phone_clicked", {
								location: "mobile_sticky_cta",
							})
						}
						className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-xl border border-border bg-surface-raised px-3 text-sm font-semibold text-content-primary transition-colors hover:border-brand focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
					>
						<FaPhone aria-hidden="true" />
						Call Us
					</a>
					<Link
						href="/contact-us"
						onClick={() =>
							track("quote_cta_clicked", {
								location: "mobile_sticky_cta",
							})
						}
						className="button-primary min-h-12 flex-1 px-3 py-3 text-sm"
					>
						Get Free Quote
					</Link>
				</div>
			</div>
		</>
	);
};

export default MobileContactBar;
