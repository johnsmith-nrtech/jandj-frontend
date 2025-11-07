import { useState } from "react";

function useDeleteConfirmation(apiDeleteFunction) {
  const [isOpen, setIsOpen] = useState(false);
  const [itemToDelete, setItemToDelete] = useState(null);

  const openConfirmation = (item) => {
    setItemToDelete(item);
    setIsOpen(true);
  };

  const closeConfirmation = () => {
    setIsOpen(false);
    setItemToDelete(null);
  };

  const confirmDelete = async () => {
    if (itemToDelete) {
      try {
        await apiDeleteFunction(itemToDelete);
        closeConfirmation();
      } catch (error) {
        console.error("Error deleting item:", error);
      }
    }
  };

  return {
    isOpen,
    openConfirmation,
    closeConfirmation,
    confirmDelete,
    itemToDelete,
  };
}

export default useDeleteConfirmation;
