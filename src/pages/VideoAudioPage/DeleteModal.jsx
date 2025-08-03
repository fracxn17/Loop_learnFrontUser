import { Button, Modal, ModalBody, ModalHeader } from "flowbite-react";
import { HiOutlineExclamationCircle } from "react-icons/hi2";
import { useDispatch } from "react-redux";
import {
  deleteVideo,
  lisingOfAudio,
  lisingOfVideo,
} from "../../Reducer/WalletSlice";

const DeleteModal = ({
  deleteModal,
  setDeleteModal,
  videoId,
  currentPage,
  currentPage1,
  setTotalPage,
  setTotalPage1,
  id,
}) => {
  const dispatch = useDispatch();
  const handleDeleteVideos = () => {
    dispatch(deleteVideo({ video_id: videoId })).then((res) => {
      console.log("Res", res);
      if (res?.payload?.status_code === 200) {
        setDeleteModal(false);

        dispatch(
          lisingOfVideo({
            entity: "video_image",
            limit: 8,
            page: currentPage1,
            user_id: id?.id,
          })
        ).then((res) => {
          console.log("Res", res);
          const total = res?.payload?.total_page;
          setTotalPage1(Number.isInteger(total) && total > 0 ? total : 1);
        });
        dispatch(
          lisingOfAudio({
            entity: "audio_image",
            limit: 8,
            page: currentPage,
            user_id: id?.id,
          })
        ).then((res) => {
          console.log("res", res);
          const total = res?.payload?.total_page;
          setTotalPage(Number.isInteger(total) && total > 0 ? total : 1);
        });
      }
    });
  };
  return (
    <>
      <Button onClick={() => setDeleteModal(true)}>Toggle modal</Button>
      <Modal
        show={deleteModal}
        size="md"
        onClose={() => setDeleteModal(false)}
        popup
      >
        <ModalHeader />
        <ModalBody>
          <div className="text-center">
            <HiOutlineExclamationCircle className="mx-auto mb-4 h-14 w-14 text-red-600 dark:text-gray-200" />
            <h3 className="mb-5 text-lg font-normal text-gray-500 dark:text-gray-400">
              Are you sure you want to delete this video?
            </h3>
            <div className="flex justify-center gap-4">
              <Button
                className="text-black bg-red-600"
                color="failure"
                onClick={() => handleDeleteVideos()}
              >
                {"Yes, I'm sure"}
              </Button>
              <Button color="gray" onClick={() => setDeleteModal(false)}>
                No, cancel
              </Button>
            </div>
          </div>
        </ModalBody>
      </Modal>
    </>
  );
};
export default DeleteModal;
