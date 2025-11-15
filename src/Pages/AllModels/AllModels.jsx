import { useLoaderData } from "react-router";
import { ModelCard } from "../../components/ModelCard";
import { useState } from "react";


const AllModels = () => {
  const data = useLoaderData();
  // console.log(data);
  const [model, setModel] = useState(data);
  const [loading, setLoading] = useState(false);


  const handleSearch = (e) => {
    e.preventDefault();

    const searchText = e.target.search.value;
    // console.log(searchText);
    setLoading(true)

    fetch(`https://3d-model-server-sigma.vercel.app/search?search=${searchText}`)
    .then(res => res.json())
    .then(data => {
      console.log(data);
      setModel(data);
      setLoading(false);
    })
  }


  return (
    <div>
      <div className="text-2xl text-center font-bold mt-10"> All Models</div>
      <p className=" text-center my-2">Explore 3d models.</p>

      <form onSubmit={handleSearch} className="text-center mt-5  mb-10 flex gap-2 justify-center">
        <label className="input rounded-full">
          <svg className="h-[1em] opacity-50" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
            <g
              strokeLinejoin="round"
              strokeLinecap="round"
              strokeWidth="2.5"
              fill="none"
              stroke="currentColor"
            >
              <circle cx="11" cy="11" r="8"></circle>
              <path d="m21 21-4.3-4.3"></path>
            </g>
          </svg>
          <input type="search" placeholder="Search" name="search"/>
        </label>
        <button className="btn btn-secondary rounded-full">{loading? "Searching..." : "Search"}</button>
      </form>

      <div className="grid grid-cols-3 lg:grid-cols-4 gap-3 my-6">
        {
          model.map(model => <ModelCard key={model._id} model={model}></ModelCard>)
        }
      </div>

    </div>
  );
};

export default AllModels;
