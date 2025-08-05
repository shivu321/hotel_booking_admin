<template>
  <div class="content-body">
    <div class="worker_serch_warp">
      <div class="d-flex row justify-content-between">
        <div class="col-md-12 pr-2">
          <h2 class="content-title">
            <a @click="$router.go(-1)" style="cursor: pointer"
              ><i class="fa-angle-left fas mr-2"></i
              ><span v-if="!this.room_id">Add Hotel Room</span>
              <span v-else>Edit Hotel Room</span>
            </a>
          </h2>
        </div>
      </div>
    </div>
    <div class="component-section no-code">
      <div class="row-sm wb-row-gap">
        <Form
          @submit="save"
          class="column columns is-12 is-multiline"
          data-vv-scope="frmAddHotel"
          ref="addEditHotel"
        >
          <div class="col-lg-12">
            <div class="card rounded-5" style="background-color: #ffffff">
              <div class="card-body p-3 p-lg-3">
                <div class="row">
                  <div class="col-lg-4 mb-4">
                    <label>
                      Room Title <span class="text-danger">*</span>
                    </label>
                    <Field
                      name="title"
                      v-model="hotel.title"
                      class="form-control"
                      rules="required"
                      :validateOnInput="true"
                      type="text"
                      autoComplete="off"
                      placeholder="Room Title"
                      autocapitalize="false"
                    />

                    <ErrorMessage name="title" class="validation-msg" />
                  </div>
                  <div class="col-lg-4 mb-4">
                    <label
                      >No of Guest <span class="text-danger">*</span></label
                    >
                    <Field
                      name="no_of_guest"
                      class="form-control"
                      rules="required"
                      :validateOnInput="true"
                      v-model="hotel.no_of_guest"
                      type="number"
                      autoComplete="off"
                      placeholder="No of Guest"
                      autocapitalize="false"
                    />
                    <ErrorMessage name="no_of_guest" class="validation-msg" />
                  </div>
                  <div class="col-lg-4 mb-4">
                    <label> Price <span class="text-danger">*</span></label>
                    <Field
                      name="price"
                      class="form-control"
                      rules="required"
                      au
                      :validateOnInput="true"
                      v-model="hotel.price"
                      type="number"
                      autoComplete="off"
                      placeholder="Price"
                      autocapitalize="false"
                    />
                    <ErrorMessage name="price" class="validation-msg" />
                  </div>
                  <div class="col-lg-4 mb-4">
                    <label>
                      Discount Price <span class="text-danger">*</span></label
                    >
                    <Field
                      name="disc_price"
                      class="form-control"
                      rules="required"
                      au
                      :validateOnInput="true"
                      v-model="hotel.disc_price"
                      type="number"
                      autoComplete="off"
                      placeholder="Disc Price"
                      autocapitalize="false"
                    />
                    <ErrorMessage name="disc_price" class="validation-msg" />
                  </div>
                  <div class="col-lg-4 mb-4">
                    <label> Tax <span class="text-danger">*</span></label>
                    <Field
                      name="tax"
                      class="form-control"
                      rules="required"
                      au
                      :validateOnInput="true"
                      v-model="hotel.tax"
                      type="number"
                      autoComplete="off"
                      placeholder="Tax"
                      autocapitalize="false"
                    />
                    <ErrorMessage name="tax" class="validation-msg" />
                  </div>
                  <div class="col-lg-12 mb-4">
                    <label> Description </label>
                    <textarea
                      name="description"
                      class="form-control"
                      :validateOnInput="true"
                      v-model="hotel.description"
                      autoComplete="off"
                      placeholder="Description"
                      autocapitalize="false"
                      rows="5"
                    ></textarea>
                    <ErrorMessage name="description" class="validation-msg" />
                  </div>
                  <div class="col-lg-12 mb-4">
                    <label> Amenities </label>
                    <vue3-tags-input
                      class="from-control"
                      :tags="amenities"
                      placeholder="enter amenities"
                      @on-tags-changed="handleChangeTag"
                    />
                  </div>
                  <div class="col-lg-12">
                    <label>Room Images</label>
                    <div class="mb-3">
                      <div class="row">
                        <div
                          class="col-md-3 mb-3"
                          v-for="(image, index) in imagePreviews"
                          :key="index"
                        >
                          <div
                            class="position-relative border rounded overflow-hidden"
                          >
                            <!-- Trash Icon Positioned -->
                            <i
                              class="fa fa-trash text-danger"
                              @click="
                                onDeleteEvent(
                                  image?.id === null
                                    ? { id: index, from: 'LOCAL' }
                                    : { id: image?.id, from: 'SERVER' }
                                )
                              "
                              style="
                                position: absolute;
                                top: 5px;
                                right: 5px;
                                background: rgba(255, 255, 255, 0.8);
                                padding: 2px;
                                border-radius: 50%;
                                cursor: pointer;
                                z-index: 10;
                              "
                            ></i>

                            <!-- Image -->
                            <img
                              :src="image?.image"
                              class="img-fluid rounded"
                              style="
                                object-fit: cover;
                                width: 100%;
                                height: 180px;
                              "
                            />
                          </div>
                        </div>
                      </div>

                      <!-- Hidden File Input -->
                      <input
                        type="file"
                        id="AddPhoto"
                        accept="image/*"
                        @change="onChange($event)"
                        multiple
                        class="d-none"
                      />
                    </div>

                    <!-- Upload Trigger -->
                    <h6 class="text-primary text-center">
                      <a href="javascript:void(0)" @click="OpenSelectImage"
                        >Choose Picture</a
                      >
                    </h6>
                  </div>
                </div>
              </div>
            </div>
            <div class="row mb-3 mt-5">
              <div class="col-12 text-center">
                <button
                  type="button"
                  class="btn btn-brand-01 mr-2 mr-lg-3 wb_disable_btn wb-cancel-btn"
                  @click="$router.go(-1)"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  id="save-btn"
                  class="btn btn-brand-01 wb-save-btn"
                >
                  Save
                </button>
              </div>
            </div>
          </div>
        </Form>
      </div>
      <div class="row">
        <div class="col-lg-12 mb-2"></div>
      </div>
    </div>
    <div
      class="modal fade wb-modal-wrapper"
      id="changePass"
      tabindex="-1"
      role="dialog"
      aria-labelledby="changePass"
      aria-hidden="true"
      style="pointer-events: none"
    >
      <div class="modal-dialog modal-dialog-centered modal-md" role="document">
        <div class="modal-content">
          <a
            class="text-right close mr-3 mt-3"
            @click="closeModal()"
            aria-label="Close"
          >
            <img src="/static/img/close-icon.svg" width="20" />
          </a>
          <div class="modal-header justify-content-center">
            <h5 class="modal-title font-22">
              <span>Change Password </span>
            </h5>
          </div>
          <Form
            @submit="updatePassword"
            class="column columns is-12 is-multiline"
            ref="frmChangePassword"
          >
            <div class="form-style modal-body pb-0 px-lg-5">
              <div class="signin-form">
                <div class="form-group">
                  <div class="login-field">
                    <label for="Password"
                      >Password<span class="text-danger">*</span></label
                    >
                    <Field
                      name="password"
                      type="password"
                      id="password"
                      v-model="changePassword.password"
                      class="form-control"
                      v-on:keydown.space="$event.preventDefault()"
                      rules="required:password|minLength:6|password"
                      :validateOnInput="true"
                      placeholder="Password"
                      autocapitalize="false"
                    />
                    <i id="button" alt="" class="fa fa-eye-slash show-icon"></i>
                  </div>
                  <ErrorMessage name="password" class="validation-msg" />
                </div>
                <div class="form-group">
                  <div class="login-field">
                    <label for="conf_password"
                      >Confirm Password<span class="text-danger">*</span></label
                    >
                    <Field
                      name="confirm_password"
                      type="password"
                      id="conf_password"
                      v-model="changePassword.confirm_password"
                      v-on:keydown.space="$event.preventDefault()"
                      rules="required:confirm password|confirmed:@password"
                      class="form-control"
                      :validateOnInput="true"
                      placeholder="Confirm Password"
                      autocapitalize="false"
                    />
                    <i id="button" alt="" class="fa fa-eye-slash show-icon"></i>
                  </div>
                  <ErrorMessage
                    name="confirm_password"
                    class="validation-msg"
                  />
                </div>
              </div>
            </div>
            <div class="modal-footer border-0 justify-content-center mb-3">
              <button
                id="cancel-btn"
                @click="closeModal()"
                type="button"
                class="btn btn-brand-01 mr-2 mr-lg-3 wb_disable_btn wb-cancel-btn"
              >
                Cancel
              </button>
              <button
                type="submit"
                class="btn btn-brand-01 wb-save-btn"
                id="update-password"
              >
                Save
              </button>
            </div>
          </Form>
        </div>
      </div>
    </div>
  </div>
  <ConfirmationModal @remove="onDeleteImage" ref="deleteImage" />
</template>
<style>
.multiselect-tags-search {
  top: -1px !important;
}
</style>
<script>
import $ from "jquery";
import Vue3TagsInput from "vue3-tags-input";
import { Form, Field, ErrorMessage } from "vee-validate";
import ConfirmationModal from "@/components/ConfirmationModal.vue";
export default {
  name: "AddEdit",
  components: {
    Form,
    Field,
    ErrorMessage,
    Vue3TagsInput,
    ConfirmationModal,
  },
  data() {
    return {
      id: this.$route.params.id,
      room_id: this.$route.params.room_id,
      iti_1: undefined,
      hotel: {
        title: "",
        description: "",
        no_of_guest: "",
        price: "",
        disc_price: "",
        tax: "",
        status: "ACTIVE",
        amenities: [],
      },
      passwordFieldType: "password",
      image: "/static/img/password.svg",
      selected_role: null,
      changePassword: {
        password: "",
        confirm_password: "",
      },
      file: "",
      images: [],
      files: [],
      imagePreviews: [],
      amenities: [],
      delete_id: "",
    };
  },

  mounted() {
    $(document).ready(function () {
      $(".show-icon").on("click", function (event) {
        event.preventDefault();
        console.log("type : ", $(this).parent().find("input").attr("type"));
        var input = $(this).parent().find("input");
        if (input.attr("type") == "text") {
          input.attr("type", "password");
          $(this)
            .parent()
            .find("i")
            .removeClass("fa-eye")
            .addClass("fa-eye-slash");
        } else if (input.attr("type") == "password") {
          input.attr("type", "text");
          $(this)
            .parent()
            .find("i")
            .removeClass("fa-eye-slash")
            .addClass("fa-eye");
        }
      });
    });
    if (this.id) {
      this.getRoomInfoDetail();
    }
  },
  methods: {
    onDeleteEvent(obj) {
      if (obj?.from === "LOCAL") {
        this.imagePreviews.splice(obj?.id, 1);
      } else {
        this.$refs.deleteImage.showModal(
          "Confirmation",
          "Are you sure you want to delete?"
        );
        this.delete_id = obj?.id;
      }
    },
    handleChangeTag(tags) {
      console.log("Amenities Tag", tags);
      this.amenities = tags;
    },
    onClearForm(formRefName) {
      this.$refs[formRefName].resetForm();
    },
    openChangePassModal() {
      window.$("#changePass").modal("show");
    },

    closeModal() {
      window.$("#changePass").modal("hide");
      this.onClearForm("frmChangePassword");
    },

    onSwitchVisibility() {
      this.passwordFieldType =
        this.passwordFieldType === "password" ? "text" : "password";
    },
    getRoomInfoDetail() {
      this.$api
        .webRequest({
          _method: "GET",
          _action: "room/" + this.id + "/details/" + this.room_id,
        })
        .then((res) => {
          this.hotel = res.info;
          this.imagePreviews = res?.info?.images;
          if (res?.info?.amenities?.length > 0) {
            res?.info?.amenities.forEach((obj) => {
              this.amenities.push(obj?.title);
            });
          }
        })
        .catch(() => {});
    },

    async save() {
      const obj = {
        title: this.hotel.title,
        description: this.hotel.description,
        no_of_guest: this.hotel.no_of_guest,
        price: this.hotel.price,
        disc_price: this.hotel.disc_price,
        tax: this.hotel.tax,
        status: this.hotel.status,
        amenities: this.amenities,
      };

      console.log("Final OBJ:", obj);

      const method = this.room_id ? "PUT" : "POST";
      const action = this.room_id
        ? `room/${this.id}/hotel/${this.room_id}`
        : `room/${this.id}/hotel`;

      try {
        const res = await this.$api.webRequest({
          _method: method,
          _action: action,
          _body: obj,
          _buttonId: "save-btn",
          _hide_loader: true,
        });

        this.$toast.success(res.message, { position: "top-right" });
        console.log("Images imagePreviews ", this.imagePreviews);
        if (this.imagePreviews.length > 0) {
          await this.imagePreviews.forEach((obj) => {
            if (typeof obj?.file === "object") {
              console.log("uploadFile", obj?.file);
              this.uploadFile(obj?.file , res?.id);
            }
          });
        }
        this.getRoomInfoDetail();
        this.$router.go(-1);
      } catch (e) {
        this.$toast.error(e.message, { position: "top-right" });
      }
    },
    updatePassword() {
      this.$api
        .webRequest({
          _method: "PUT",
          _action: "hotel/password/" + this.id + "/set",
          _body: this.changePassword,
          _buttonId: "update-password",
          _hide_loader: true,
        })
        .then((res) => {
          // window.$("#changePass").modal("hide");
          this.$toast.success(res.message, { position: "top-right" });
          this.closeModal();
        })
        .catch((e) => {
          this.$toast.error(e.message, { position: "top-right" });
        });
    },
    onChange(e) {
      const files = Array.from(e.target.files);
      this.files = files;
      if (this.imagePreviews?.length === 0) {
        this.imagePreviews = [];
      }
      files.forEach((file,index) => {
        const reader = new FileReader();
        reader.onload = (event) => {
          this.imagePreviews.push({
            id: null,
            image: event.target.result,
            file: files[index],
          });
        };
        reader.readAsDataURL(file);
      });
      console.log("images", this.imagePreviews);
    },

    OpenSelectImage(e) {
      e.stopImmediatePropagation();
      window.$("#AddPhoto").click();
    },
    uploadFile(file, id) {
      console.log("profile_image file", this.file);
      this.$api
        .uploadImageAPI({
          _action: "upload-room/" + id + "/image",
          _key: "image",
          _file: file,
        })
        .then((res) => {
          this.$toast.success(res.message, {
            postion: "top-right",
          });

          this.emitter.emit("profile_image", res);
        })
        .catch((e) => {
          this.$toast.error(e.message, {
            postion: "top-right",
          });
        });
    },
    onDeleteImage() {
      var method = "DELETE";
      this.$api
        .webRequest({
          _method: method,
          _action: "delete/" + this.delete_id +"/image",
        })
        .then((res) => {
          if (res) {
            this.$refs.deleteImage.closeModal();
            this.getRoomInfoDetail();
            this.$toast.success(res.message, {
              position: "top-right",
            });
          }
        })
        .catch((e) => {
          this.$refs.deleteImage.removeLoader();
          this.$toast.error(e.message, {
            position: "top-right",
          });
        });
    },
  },
};
</script>

<style>
.multiselect-tags-search {
  top: -1px !important;
}
</style>
