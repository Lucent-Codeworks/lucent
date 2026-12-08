import React from "react";

export const Logo = () => {
	return (
		<svg
			xmlns="http://www.w3.org/2000/svg"
			viewBox="0 0 64 64"
			className="h-10 w-10 fill-primary"
			aria-label="Lucent"
		>
			<rect x="10" y="6" width="20" height="52" rx="5" fillOpacity=".65" />
			<rect x="10" y="38" width="44" height="20" rx="5" fillOpacity=".65" />
			<circle cx="45" cy="17" r="8" />
		</svg>
	);
};
