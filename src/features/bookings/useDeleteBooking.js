import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { deleteBooking as deleteBookingAPI } from "../../services/apiBookings";

export default function useDeleteBooking() {
  const queryClient = useQueryClient();

  const { isPending: isDeleting, mutate: deleteBooking } = useMutation({
    mutationFn: deleteBookingAPI,
    mutationKey: ["deleteBooking"],
    onSuccess: () => {
      toast.success("Booking successfully deleted");
      queryClient.invalidateQueries(["bookings"]);
    },
    onError: (error) => toast.error(error.message),
  });

  return { isDeleting, deleteBooking };
}
