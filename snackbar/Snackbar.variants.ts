import { SnackBarClasses, SnackBarVariantProps } from './SnackBar.types';

export const variants: {
	props: SnackBarVariantProps;
	classNames: SnackBarClasses;
}[] = [
	{
		props: {
			variant: "default",
		},
		classNames: {
			root: "bg-blue-600 text-white",
			container: "flex items-center justify-between p-4",
			content: "flex flex-col gap-1",
			overline: "text-sm opacity-80",
			message: "font-bold",
			close:
				"ml-4 inline-flex min-h-6 min-w-6 items-center justify-center rounded-full px-1.5 py-0.5 leading-none focus:outline-none focus-visible:outline focus-visible:outline-1 focus-visible:outline-white",
		},
	},
	{
		props: {
			variant: "dark",
		},
		classNames: {
			root: "bg-slate-900 text-white rounded-xl shadow-sm",
			container: "flex items-center justify-between p-4",
			content: "flex flex-col gap-1",
			overline: "text-sm opacity-90",
			message: "font-bold",
			close:
				"ml-4 inline-flex min-h-6 min-w-6 items-center justify-center rounded-full px-1.5 py-0.5 leading-none focus:outline-none focus-visible:outline focus-visible:outline-1 focus-visible:outline-white",
		},
	},
	{
		props: {
			variant: "light",
		},
		classNames: {
			root: "bg-white text-slate-900 rounded-xl border border-slate-200 shadow-sm",
			container: "flex items-center justify-between p-4",
			content: "flex flex-col gap-1",
			overline: "text-sm text-slate-600",
			message: "font-bold",
			close:
				"ml-4 inline-flex min-h-6 min-w-6 items-center justify-center rounded-full px-1.5 py-0.5 leading-none focus:outline-none focus-visible:outline focus-visible:outline-1 focus-visible:outline-slate-900",
		},
	},
	{
		props: {
			variant: "super_large",
		},
		classNames: {
			root: "bg-gray-100 text-black",
			container: "p-6 border border-gray-300",
			content: "flex flex-col gap-4",
			overline: "uppercase tracking-wide text-xs",
			message: "text-lg font-semibold",
			close:
				"rounded-sm text-sm underline underline-offset-2 focus:outline-none focus-visible:outline focus-visible:outline-1 focus-visible:outline-black focus-visible:outline-offset-2",
		},
	},
	{
		props: {
			variant: "compact",
		},
		classNames: {
			root: "bg-blue-600 text-white",
			container: "flex items-center justify-between px-3 py-2",
			content: "flex flex-col gap-0.5",
			overline: "text-xs opacity-80",
			message: "text-sm font-medium",
			close:
				"ml-2 inline-flex min-h-5 min-w-5 items-center justify-center rounded-full px-1 py-0.5 text-xs leading-none focus:outline-none focus-visible:outline focus-visible:outline-1 focus-visible:outline-white",
		},
	},
];

export default variants;
