import buttonHandler from "../hooks/buttonHandler";

type dtNorButton = {
  name: string;
  link: string;
};

function imgButton({ img, link }) {
  return (
    <div>
      <button
        type="button"
        onClick={() => buttonHandler(link)}
        className="h-10 w-10 mt-2 flex justify-center items-center cursor-pointer"
      >
        <img src={img} alt="" />
      </button>
    </div>
  );
}
function norButton({ name, link }: dtNorButton) {
  return (
    <div>
      <button
        type="button"
        onClick={() => buttonHandler(link)}
        className="h-10 w-10 mt-2 flex justify-center items-center cursor-pointer"
      >
        {name}
      </button>
    </div>
  );
}

type dt = {
  title: string;
  link: string;
};

function ProjectCardd({ title, link }: dt) {
  return (
    <div>
      <button
        type="button"
        onClick={() => buttonHandler(link)}
        className="h-10 w-10 mt-2 flex justify-center items-center cursor-pointer"
      >
        <img src={title} alt="" />
      </button>
    </div>
  );
}

export default ProjectCardd;
