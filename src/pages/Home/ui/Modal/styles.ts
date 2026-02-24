export const FILTER_MODAL = {
	overlay: 'fixed top-0 bottom-0 inset-0 bg-black/30 backdrop-blur-sm z-40',
	container: `
		absolute
		z-50
		top-10 
		left-1/2 
		-translate-x-1/2 
		w-[90%] 
		max-w-4xl 
		bg-white 
		rounded-2xl 
		border 
		border-gray-200 
		px-8 
		py-10 
		text-[#31393C] 
		shadow-xl`,
	title: 'text-3xl font-medium text-center mb-8',
	close: 'absolute top-6 right-6 text-gray-500 hover:text-gray-800 transition'
}
