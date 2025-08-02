import { useForm } from "react-hook-form";
import DashboardHeading from "../dashboard/DashboardHeading";
import { Field } from "../../components/field";
import { Label } from "../../components/label";
import { Input } from "../../components/input";
import { Radio } from "../../components/checkbox";
import { Button } from "../../components/button";
import { statusCategory } from "../../utils/constants";
import slugify from "slugify";
import { addDoc, collection, Timestamp } from "firebase/firestore";
import { db } from "../../firebase/firebase-config";
import { toast } from "react-toastify";
import { useEffect } from "react";

const CategoryAddNew = () => {
  const {
    control,
    watch,
    handleSubmit,
    reset,
    formState: { isValid, isSubmitting },
  } = useForm({
    mode: "onChange",
    defaultValues: {
      name: "",
      slug: "",
      status: 1,
    },
  });
  const watchStatus = watch("status");
  useEffect(() => {
    document.title = "Monkey Blogging - Add new category";
  });

  const addCateporyHandler = async (values) => {
    if (!isValid) return;
    const newValues = { ...values };
    const submitData = await new Promise((resolve) =>
      setTimeout(() => resolve(newValues), 2000)
    )
      .then((values) => {
        values.name = values.name.trim().toLowerCase();
        values.slug = slugify(values.slug || values.name, {
          remove: /[^\w -]/g,
          lower: true,
          trim: true,
        });
        values.status = Number(values.status);
        return values;
      })
      .then((valuesFinal) => {
        addDoc(collection(db, "categories"), {
          ...valuesFinal,
          createdAt: Timestamp.fromDate(new Date()),
          updatedAt: null,
        })
          .then(() => {
            toast.success("Create new category successfully!", {
              hideProgressBar: true,
              pauseOnHover: false,
              autoClose: 1500,
            });
          })
          .catch((err) => {
            console.error(err);
            toast.error("Create new category failed!", {
              hideProgressBar: true,
              pauseOnHover: false,
              autoClose: 1500,
            });
          });
      })
      .catch((err) => {
        console.error(err);
        toast.error("Create new category failed!", {
          hideProgressBar: true,
          pauseOnHover: false,
          autoClose: 1500,
        });
      })
      .finally(() =>
        reset({
          name: "",
          slug: "",
          status: 1,
        })
      );

    return submitData;
  };
  return (
    <div>
      <DashboardHeading
        title="New category"
        desc="Add new category"
      ></DashboardHeading>
      <form onSubmit={handleSubmit(addCateporyHandler)} autoComplete="off">
        <div className="grid grid-cols-2 mb-10 gap-x-16">
          <Field>
            <Label>Name</Label>
            <Input
              control={control}
              name="name"
              placeholder="Enter category name"
              required
            ></Input>
          </Field>
          <Field>
            <Label>Slug</Label>
            <Input
              control={control}
              name="slug"
              placeholder="Enter slug for category"
            ></Input>
          </Field>
        </div>
        <div className="form-layout">
          <Field>
            <Label>Status</Label>
            <div className="flex flex-wrap gap-x-5">
              <Radio
                value={statusCategory.APPROVED}
                name="status"
                id="approved"
                control={control}
                checked={Number(watchStatus) === statusCategory.APPROVED}
              >
                Approved
              </Radio>
              <Radio
                value={statusCategory.UNAPPROVED}
                name="status"
                control={control}
                id="unapproved"
                checked={Number(watchStatus) === statusCategory.UNAPPROVED}
              >
                Unapproved
              </Radio>
            </div>
          </Field>
        </div>
        <Field>
          <Button
            width={"30rem"}
            height={"6rem"}
            type="submit"
            isLoading={isSubmitting}
            disabled={isSubmitting}
          >
            Add new category
          </Button>
        </Field>
      </form>
    </div>
  );
};

export default CategoryAddNew;
