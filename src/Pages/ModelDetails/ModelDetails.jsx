import { use, useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import Swal from "sweetalert2";
import { AuthContext } from "../../context/AuthContext";
import toast from "react-hot-toast";

const ModelDetails = () => {

  const navigate = useNavigate();
  const { id } = useParams();
  const [model, setModel] = useState({});
  const [loading, setLoading] = useState(true);
  const { user } = use(AuthContext);
  const [refetch, setRefetch] = useState(false);

  useEffect(() => {
    fetch(`https://3d-model-server-sigma.vercel.app/models/${id}`, {
      headers: {
        authorization: `Bearer ${user.accessToken}`,
      }
    })
      .then((res) => res.json())
      .then((data) => {
        setModel(data.result);
        console.log(data);
        setLoading(false);
      });
  }, [id, user, refetch])

  const handleDlete = () => {

    if (!model._id) { // Check if _id exists before proceeding
      toast.error("Model ID not found.");
      return;
    }

    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!"
    }).then((result) => {
      if (result.isConfirmed) {

        fetch(`https://3d-model-server-sigma.vercel.app/models/${model._id}`, {
          method: 'DELETE',
          headers: {
            "content-type": "application/json",
            authorization: `Bearer ${user.accessToken}`,
          },
        })
          .then(res => res.json())
          .then(data => {
            console.log(data);
            navigate('/all-models')
            Swal.fire({
              title: "Deleted!",
              text: "Your file has been deleted.",
              icon: "success"
            });
          })
          .catch(error => {
            console.log(error);
          })
      }
    });
  }

  const handleDownload = () => {
    if (!model._id) { // Check if _id exists before proceeding
      toast.error("Model ID not found.");
      return;
    }

    const finalModel = {
      name: model.name,
      downloads: model.downloads,
      created_by: model.created_by,
      description: model.description,
      category: model.category,
      thumbnailUrl: model.thumbnailUrl,
      created_at: new Date(),
      downloaded_by: user.email
    }

    fetch(`https://3d-model-server-sigma.vercel.app/downloads/${model._id}`, {
      method: 'POST',
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify(finalModel),
    })
      .then(res => res.json())
      .then(data => {
        console.log(data);
        // navigate('/all-models')
        toast.success("Download Successful");
        setRefetch(!refetch);
      })
      .catch(error => {
        console.log(error);
      })
  }


  if (loading) {
    return <div>Loading.......</div>
  }

  return (
    <div className="max-w-5xl mx-auto p-4 md:p-6 lg:p-8">
      <div className="card bg-base-100 shadow-xl border border-gray-200 rounded-2xl overflow-hidden">
        <div className="flex flex-col md:flex-row gap-8 p-6 md:p-8">
          <div className="shrink-0 w-full md:w-1/2">
            <img
              src={model.thumbnailUrl}
              alt=""
              className="w-full object-cover rounded-xl shadow-md"
            />
          </div>

          <div className="flex flex-col justify-center space-y-4 w-full md:w-1/2">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-800">
              {model.name}
            </h1>

            <div className="flex gap-3">
              <div className="flex gap-2">
                <div className="badge badge-lg badge-outline text-pink-600 border-pink-600 font-medium">
                  {model.category}
                </div>
                <div className="badge badge-lg badge-outline text-pink-600 border-pink-600 font-medium">
                  Downloaded: {model.downloads}
                </div>
              </div>
            </div>

            <p className="text-gray-600 leading-relaxed text-base md:text-lg">
              {model.description}
            </p>

            <div className="flex gap-3 mt-6">
              <Link
                to={`/update-model/${model._id}`}
                className="btn btn-primary rounded-full bg-linear-to-r from-pink-500 to-red-600 text-white border-0 hover:from-pink-600 hover:to-red-700"
              >
                Update Model
              </Link>
              <button
                onClick={handleDownload}
                className="btn btn-secondary rounded-full">
                Download
              </button>
              <button
                onClick={handleDlete}
                className="btn btn-outline rounded-full border-gray-300 hover:border-pink-500 hover:text-pink-600">
                Delete
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ModelDetails;
