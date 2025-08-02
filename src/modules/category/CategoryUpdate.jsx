import { useNavigate, useSearchParams } from "react-router-dom";
import DashboardHeading from "../dashboard/DashboardHeading";
import { Field } from "../../components/field";
import { Label } from "../../components/label";
import { Radio } from "../../components/checkbox";
import { Button } from "../../components/button";
import { useForm } from "react-hook-form";
import { statusCategory } from "../../utils/constants";
import { Input } from "../../components/input";
import { useEffect } from "react";
import { doc, getDoc, Timestamp, updateDoc } from "firebase/firestore";
import { db } from "../../firebase/firebase-config";
import slugify from "slugify";
import { toast } from "react-toastify";

const CategoryUpdate = () => {
  const [param] = useSearchParams();
  const categoryId = param.get("id");
  const navigate = useNavigate();
  const {
    control,
    watch,
    handleSubmit,
    formState: { isValid, isSubmitting },
    reset,
  } = useForm({
    mode: "onChange",
    defaultValues: {
      name: "",
      slug: "",
      status: 1,
    },
  });
  useEffect(() => {
    async function getSingleCategory() {
      const singleRef = doc(db, "categories", categoryId);
      await getDoc(singleRef).then((doc) => reset(doc.data()));
    }
    getSingleCategory();
  }, [categoryId, reset]);
  const watchStatus = watch("status");
  const updateCateporyHandler = (values) => {
    if (!isValid) return null;
    const promise = new Promise((resolve) =>
      setTimeout(() => resolve(values), 2000)
    )
      .then((values) => {
        values.name = values.name.toLowerCase();
        values.slug = slugify(values.slug || values.name, {
          remove: /[^\w -]/g,
          lower: true,
          trim: true,
        });
        values.status = Number(values.status);
        return values;
      })
      .then(async (data) => {
        await updateDoc(doc(db, "categories", categoryId), {
          ...data,
          updatedAt: Timestamp.fromDate(new Date()),
        });
      })
      .then(() => {
        navigate("/manage/category");
        toast.success("Update category successfully!", {
          hideProgressBar: true,
          pauseOnHover: false,
          autoClose: 1500,
        });
      });
    return promise;
  };
  if (!categoryId) return null;
  return (
    <div>
      <DashboardHeading
        title="Upadate category"
        desc={`Update your category id: ${categoryId}`}
      ></DashboardHeading>
      <form onSubmit={handleSubmit(updateCateporyHandler)} autoComplete="off">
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
            Update category
          </Button>
        </Field>
      </form>
    </div>
  );
};

export default CategoryUpdate;
