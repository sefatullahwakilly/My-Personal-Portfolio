

export default function LanguagesBoxes({name, icon:Icon, color}) {
  return (
    <div className="w-full min-w-0 bg-olive-100 border border-cyan-200/60 hover:scale-105 duration-500 rounded-lg shadow-2xl p-4 sm:p-5">

      <div className="flex justify-center mb-3">
        <Icon size={35} color={color} />
      </div>
      <h1 className="text-base sm:text-lg font-bold text-center break-words">
        {name}
      </h1>

    </div>
  );
}
