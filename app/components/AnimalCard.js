export const AnimalCard = ({ pets }) => {
  return (
    <div className="grid grid-cols-3 w-[800px] gap-4">
      {pets.map((pet) => (
        <div
          key={pet.id}
          className="p-5 bg-white rounded-xl drop-shadow-sm flex flex-col items-center"
        >
          <h1 className="text-[32px]">{pet.emoji}</h1>
          <h1>{pet.name}</h1>
        </div>
      ))}
    </div>
  );
};
