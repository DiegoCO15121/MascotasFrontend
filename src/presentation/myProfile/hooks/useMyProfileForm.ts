import { useForm } from "react-hook-form"

export const useMyProfileForm = () => {
    const {handleSubmit, control, formState:{errors} } = useForm()


    return {control, errors}
}