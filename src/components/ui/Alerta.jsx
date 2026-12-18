const variantes = {
  primary:
    "text-(--text-color-700) bg-(--text-color-50) border border-(--text-color-500) hover:bg-(--text-color-500) hover:text-(--text-color-50) focus:ring-4 focus:ring-(--text-color-200)",
  secondary:
    "text-(--text-color-700) bg-(--text-color-50) border border-(--text-color-500) hover:bg-(--text-color-500) hover:text-(--text-color-50) focus:ring-4 focus:ring-(--text-color-200)",
  danger:
    "text-red-700 bg-red-50 border border-red-500 hover:bg-red-500 hover:text-red-50 focus:ring-4 focus:ring-red-200",
  success:
    "text-green-700 bg-green-50 border border-green-500 hover:bg-green-500 hover:text-green-50 focus:ring-4 focus:ring-green-200",
  error:
    "text-red-700 bg-red-50 border border-red-500 hover:bg-red-500 hover:text-red-50 focus:ring-4 focus:ring-red-200",
  warning:
    "text-yellow-700 bg-yellow-50 border border-yellow-500 hover:bg-yellow-500 hover:text-yellow-50 focus:ring-4 focus:ring-yellow-200",
};

const tamanios = {
  s: "text-sm px-3 py-2",
  m: "text-base px-4 py-2",
  l: "text-lg px-5 py-3",
  xl: "text-xl px-6 py-4",
};

function Alerta({
  children = "Alerta JSX",
  variant = "secondary",
  size = "m",
  onClick,
}) {
  return (
    <div
      type="div"
      onClick={onClick}
      className={` 
    m-2 w-fit min-w-64 border-l-4 shadow-md font-medium rounded-card ${variantes[variant]} ${tamanios[size]}`}>
    
      {children}
    </div>
  );
}
export default Alerta;
