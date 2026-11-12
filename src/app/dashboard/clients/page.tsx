import CreateClientsForm from "./CreateClientsForm";
import ListClients from "./ListClients";

const ClientsPage = () => {
  return (
    <div className="flex justify-center items-center gap-24 p-7 relative">
      <CreateClientsForm />
      <ListClients />
    </div>
  );
};

export default ClientsPage;
