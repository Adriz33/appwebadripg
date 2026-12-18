const variantes = {
  primary: "text-(--text-color-700) bg-(--text-color-50) border border-(--text-color-500) hover:bg-(--text-color-500) hover:text-(--text-color-50) focus:ring-4 focus:ring-(--text-color-200) font-medium leading-5 rounded-card focus:outline-none",
  secondary: "text-(--text-color-700) bg-(--text-color-50) border border-(--text-color-500) hover:bg-(--text-color-500) hover:text-(--text-color-50) focus:ring-4 focus:ring-(--text-color-200) font-medium leading-5 rounded-card focus:outline-none",
  danger: "text-red-700 bg-red-50 border border-red-500 hover:bg-red-500 hover:text-red-50 focus:ring-4 focus:ring-red-200 font-medium leading-5 rounded-card focus:outline-none",
  success: "text-green-700 bg-green-50 border border-green-500 hover:bg-green-500 hover:text-green-50 focus:ring-4 focus:ring-green-200 font-medium leading-5 rounded-card focus:outline-none",
  error: "text-red-700 bg-red-50 border border-red-500 hover:bg-red-500 hover:text-red-50 focus:ring-4 focus:ring-red-200 font-medium leading-5 rounded-card focus:outline-none",
  warning: "text-yellow-700 bg-yellow-50 border border-yellow-500 hover:bg-yellow-500 hover:text-yellow-50 focus:ring-4 focus:ring-yellow-200 font-medium leading-5 rounded-card focus:outline-none",

};

const tamanios = {
    xs: "text-xs px-2 py-1",
    s: "text-sm px-3 py-2",
    m: "text-base px-4 py-2",
    l: "text-lg px-5 py-3",
    xl: "text-xl px-6 py-4",
}



function Boton( {children = "Boton JSX", variant = "secondary", size = "m", onClick} ) {
  return (
    <button
      type="button" onClick={onClick}
      className={`m-2 cursor-pointer shadow-md transition hover:-translate-y-0.5 hover:shadow-lg active:translate-y-0 active:shadow-sm ${variantes[variant]} ${tamanios[size]}`}>
      {children}
    </button>
  );
}

export default Boton;
