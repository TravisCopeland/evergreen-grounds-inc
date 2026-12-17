"use client";
import { useRouter } from "next/navigation";

const RequestQuoteButton = () => {
	const router = useRouter();

	return (
		<div className="hidden lg:block">
			<button
				type="button"
				onClick={() => router.push("/contact-us")}
				className="button-primary"
			>
				Get Free Quote
			</button>
		</div>
	);
};

export default RequestQuoteButton;
