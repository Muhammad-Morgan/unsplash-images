import { useQuery } from "@tanstack/react-query";
import customFetch from "../utiles/customInstance";
import { useGlobalContext } from "../context";
import Loading from "./Loading";
const Gallery = () => {
  const { searchTerm } = useGlobalContext();
  const { data, isError, isLoading } = useQuery({
    queryKey: ["images", searchTerm],
    queryFn: async () => {
      try {
        const { data } = await customFetch(
          `/photos?client_id=${
            import.meta.env.VITE_API_KEY
          }&query=${searchTerm}`
        );

        return data;
      } catch (error) {
        console.log(error.response);
      }
    },
  });

  if (isLoading) {
    return <Loading />;
  }
  if (isError) {
    return <h1 style={{ marginTop: "3rem" }}>Oops...</h1>;
  }
  const galleryList = data?.results;
  if (galleryList.length < 1) {
    return <h1 style={{ marginTop: "3rem" }}>No matching results...</h1>;
  }
  return (
    <section className="image-container">
      {galleryList.map((item) => {
        return (
          <img
            key={item.id}
            src={item.urls.regular}
            alt={item.alt_description}
            className="img"
          />
        );
      })}
    </section>
  );
};

export default Gallery;
