const Link = ({ item }) => {
  const { name, url } = item;
  return (
    <li className="border border-gray-700 md:border-0 rounded px-8 md-px-0 py-1 ">
      <a href={url}>{name}</a>
    </li>
  );
};

export default Link;
