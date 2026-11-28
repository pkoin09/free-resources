// Access label with a colored dot; green when the material is completely free.
export default function AccessPill({ access }) {
  const open = access === "Completely free";
  return (
    <span className={open ? "access-pill open" : "access-pill"}>
      <i />
      {access}
    </span>
  );
}
