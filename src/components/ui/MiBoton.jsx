const variantes = {
  primary: "text-(--text-color-700) bg-(--text-color-50) border border-(--text-color-500) hover:bg-(--text-color-500) hover:text-(--text-color-50) focus:ring-4 focus:ring-(--text-color-200) font-medium leading-5 rounded-card text-sm px-4 py-2.5 focus:outline-none",
  secondary: "text-(--text-color-700) bg-(--text-color-50) border border-(--text-color-500) hover:bg-(--text-color-500) hover:text-(--text-color-50) focus:ring-4 focus:ring-(--text-color-200) font-medium leading-5 rounded-card text-sm px-4 py-2.5 focus:outline-none",
  danger: "text-red-700 bg-red-50 border border-red-500 hover:bg-red-500 hover:text-red-50 focus:ring-4 focus:ring-red-200 font-medium leading-5 rounded-card text-sm px-4 py-2.5 focus:outline-none",
  success: "text-green-700 bg-green-50 border border-green-500 hover:bg-green-500 hover:text-green-50 focus:ring-4 focus:ring-green-200 font-medium leading-5 rounded-card text-sm px-4 py-2.5 focus:outline-none",
  error: "text-red-700 bg-red-50 border border-red-500 hover:bg-red-500 hover:text-red-50 focus:ring-4 focus:ring-red-200 font-medium leading-5 rounded-card text-sm px-4 py-2.5 focus:outline-none",
  warning: "text-yellow-700 bg-yellow-50 border border-yellow-500 hover:bg-yellow-500 hover:text-yellow-50 focus:ring-4 focus:ring-yellow-200 font-medium leading-5 rounded-card text-sm px-4 py-2.5 focus:outline-none",

};

const tamanios = {
    xs: "text-xs px-2 py-1",
    s: "text-s px-3 py-2",
    m: "text-base px-4 py-2",
    l: "text-l px-5 py-3",
    xl: "text-xl px-6 py-4",
}



function MiBoton( {children = "Boton JSX", variant = "secondary", size = "m" } ) {
  return (
    <button
      type="button"
      className={`text-(--text-color-700) bg-(--text-color-50) border border-(--text-color-500)
       hover:bg-(--text-color-500) hover:text-(--text-color-50) focus:ring-4 focus:ring-(--text-color-200) 
       font-medium leading-5 rounded-card text-sm px-4 py-2.5 focus:outline-none ${variantes[variant]} ${tamanios[size]}`}
       >
      {children}
    </button>
  );
}

export default MiBoton;
