<template>
  <div class="content-body">
    <div class="worker_serch_warp">
      <div class="d-flex row justify-content-between">
        <div class="col-md-12 pr-2">
          <h2 class="content-title">
            <a @click="$router.go(-1)" style="cursor: pointer"
              ><i class="fa-angle-left fas mr-2"></i
              ><span v-if="!this.id">Add Hotel</span>
              <span v-else>Edit Hotel</span>
            </a>
          </h2>
        </div>
      </div>
    </div>
    <div class="component-section no-code">
      <div
        class="alert alert-danger"
        role="alert"
        v-if="roomCount === 0 && this.id !== null"
      >
        This hotel is currently <strong>not visible to users</strong> because it
        doesn't have any rooms added. Please
        <a href="#" class="alert-link">add at least one room</a> to make it
        available.
      </div>
      <ul class="nav nav-tabs" id="myTab" role="tablist">
        <li class="nav-item">
          <a
            class="nav-link active"
            id="hotel-tab"
            data-toggle="tab"
            href="#hotel"
            role="tab"
            aria-controls="hotel"
            aria-selected="true"
            >Hotel Details</a
          >
        </li>
        <li class="nav-item" v-show="id !== null">
          <a
            class="nav-link"
            id="room-tab"
            data-toggle="tab"
            href="#room"
            role="tab"
            aria-controls="room"
            aria-selected="false"
            >Room Details</a
          >
        </li>
      </ul>
      <div class="tab-content" id="myTabContent">
        <div
          class="tab-pane fade show active"
          id="hotel"
          role="tabpanel"
          aria-labelledby="hotel-tab"
        >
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
                        <label> Name <span class="text-danger">*</span> </label>
                        <Field
                          name="name"
                          v-model="hotel.name"
                          class="form-control"
                          rules="required"
                          :validateOnInput="true"
                          type="text"
                          autoComplete="off"
                          placeholder="Name"
                          autocapitalize="false"
                        />

                        <ErrorMessage name="name" class="validation-msg" />
                      </div>
                      <div class="col-lg-4 mb-4">
                        <label> Email <span class="text-danger">*</span></label>
                        <Field
                          name="email"
                          class="form-control"
                          rules="required|email"
                          au
                          :validateOnInput="true"
                          v-model="hotel.email"
                          type="email"
                          autoComplete="off"
                          placeholder="Email"
                          autocapitalize="false"
                        />
                        <ErrorMessage name="email" class="validation-msg" />
                      </div>
                      <div class="col-lg-4 mb-4">
                        <label> Phone <span class="text-danger">*</span></label>
                        <Field
                          name="phone"
                          class="form-control"
                          rules="required"
                          au
                          :validateOnInput="true"
                          v-model="hotel.phone"
                          type="text"
                          autoComplete="off"
                          placeholder="Phone"
                          autocapitalize="false"
                        />
                        <ErrorMessage name="phone" class="validation-msg" />
                      </div>
                      <div class="col-lg-4 mb-4">
                        <label> City <span class="text-danger">*</span></label>
                        <Field
                          name="city"
                          class="form-control"
                          rules="required"
                          au
                          :validateOnInput="true"
                          v-model="hotel.city"
                          type="text"
                          autoComplete="off"
                          placeholder="City"
                          autocapitalize="false"
                        />
                        <ErrorMessage name="city" class="validation-msg" />
                      </div>
                      <div class="col-lg-4 mb-4">
                        <label>
                          Address <span class="text-danger">*</span></label
                        >
                        <Field
                          name="address"
                          class="form-control"
                          rules="required"
                          au
                          :validateOnInput="true"
                          v-model="hotel.address"
                          type="text"
                          autoComplete="off"
                          placeholder="Address"
                          autocapitalize="false"
                        />
                        <ErrorMessage name="address" class="validation-msg" />
                      </div>
                      <div class="col-lg-4 mb-4">
                        <label>
                          Pincode <span class="text-danger">*</span></label
                        >
                        <Field
                          name="pincode"
                          class="form-control"
                          rules="required"
                          au
                          :validateOnInput="true"
                          v-model="hotel.pincode"
                          type="text"
                          autoComplete="off"
                          placeholder="Pincode"
                          autocapitalize="false"
                        />
                        <ErrorMessage name="pincode" class="validation-msg" />
                      </div>
                      <div class="col-lg-4 mb-4">
                        <label> State <span class="text-danger">*</span></label>
                        <Field
                          name="state"
                          class="form-control"
                          rules="required"
                          au
                          :validateOnInput="true"
                          v-model="hotel.state"
                          type="text"
                          autoComplete="off"
                          placeholder="State"
                          autocapitalize="false"
                        />
                        <ErrorMessage name="state" class="validation-msg" />
                      </div>
                      <div class="col-lg-4 mb-4">
                        <label>
                          Country <span class="text-danger">*</span></label
                        >
                        <Field
                          name="country"
                          class="form-control"
                          rules="required"
                          au
                          :validateOnInput="true"
                          v-model="hotel.country"
                          type="text"
                          autoComplete="off"
                          placeholder="Country"
                          autocapitalize="false"
                        />
                        <ErrorMessage name="country" class="validation-msg" />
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
                        <ErrorMessage
                          name="description"
                          class="validation-msg"
                        />
                      </div>

                      <div class="col-lg-12">
                        <label>Upload Hotel Thumbnail</label>
                        <div class="picture mb-3">
                          <img
                            :src="
                              hotel.image
                                ? hotel.image
                                : '/static/img/placeholder.png'
                            "
                            class="image"
                            style="width: 120px !important"
                            id="img_hoder_1"
                          />
                          <input
                            type="file"
                            id="AddPhoto"
                            accept="image/*"
                            @change="onChange($event)"
                            class="d-none"
                          />
                        </div>
                        <h6 class="text-primary">
                          <a
                            href="javascript:void(0)"
                            @click="OpenSelectImage($event)"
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
        </div>
        <div
          class="tab-pane fade"
          id="room"
          role="tabpanel"
          aria-labelledby="room-tab"
        >
          <div class="card rounded-5">
            <div class="card-body p-3 p-lg-3">
              <div class="row">
                <div class="col-lg-12 mb-2 text-right">
                  <a
                    @click="addRooms()"
                    class="btn btn-brand-02"
                    v-if="access.can_create == 1"
                  >
                    + Add
                  </a>
                </div>
              </div>
              <div class="table-responsive">
                <table class="table table-primary mg-b-0">
                  <thead>
                    <tr>
                      <th scope="col" class="sorting">Title</th>
                      <th scope="col" class="sorting">No of Guest</th>
                      <th scope="col" class="sorting">Status</th>
                      <th scope="col" class="">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr v-if="loader">
                      <td colspan="6" class="text-center">
                        <div
                          class="spinner-border spinner-color"
                          role="status"
                        ></div>
                      </td>
                    </tr>
                    <tr v-else v-for="item in list" :key="item.id">
                      <td>{{ item?.title }}</td>
                      <td>{{ item?.no_of_guest }}</td>

                      <td>
                        <span
                          :style="
                            item.status == 'ACTIVE'
                              ? 'color:#5CC82A'
                              : 'color: #DADADA'
                          "
                          >{{ $helperService.getTitleCase(item.status) }}</span
                        >
                      </td>
                      <td>
                        <a
                          title="Edit"
                          class="mx-2"
                          style="cursor: pointer"
                          @click="editHotelRoom(item)"
                          v-if="access.can_update == 1"
                          ><i class="fas fa-edit"></i
                        ></a>
                        <a
                          title="View"
                          class="mx-2"
                          v-else
                          style="cursor: pointer"
                          @click="editHotelRoom(item)"
                          ><i class="fa-solid fa-eye"></i
                        ></a>
                        <a
                          title="View"
                          class="mx-2"
                          v-if="access.can_delete == 1 && my_user_id != item.id"
                          style="cursor: pointer"
                          @click="onDeleteEvent(item.uuid)"
                          ><i class="fa fa-trash" aria-hidden="true"></i
                        ></a>
                      </td>
                    </tr>
                  </tbody>
                </table>
                <ErrorComponent
                  @retry="onGetUserList(1)"
                  ref="errorComponent"
                />
              </div>
              <div class="row">
                <div class="col-lg-12 mt-5 text-center">
                  <div class="page-bottom-pagination text-right">
                    <Pagination
                      @page-change="pageChange"
                      @items-per-page-change="itemsPerPageChange"
                      ref="rolePagination"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<style>
.multiselect-tags-search {
  top: -1px !important;
}
</style>
<script>
import $ from "jquery";
import Pagination from "@/components/Pagination";
import ErrorComponent from "@/components/ErrorComponent";
import { Form, Field, ErrorMessage } from "vee-validate";
export default {
  name: "AddEdit",
  components: {
    Form,
    Field,
    ErrorMessage,
    Pagination,
    ErrorComponent,
  },
  data() {
    return {
      id: this.$route.params.id,
      hotel: {
        name: "",
        email: "",
        city: "",
        state: "",
        country: "",
        address: "",
        pincode: "",
        description: "",
        status: "ACTIVE",
      },
      currentPage: 1,
      totalPage: 0,
      itemsPerPage: 10,
      list: [],
      access: {
        can_read: 1,
        can_create: 1,
        can_update: 1,
        can_print: 1,
        can_delete: 1,
      },
      filterObj: {
        keyword: "",
        offset: 1,
        sort_by: "hotel_rooms.created_at",
        sort_order: "desc",
        row_per_page: 10,
        status: "",
      },
      file: "",
      images: [],
      roomCount: 0,
      loader: false,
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
      this.gethotelInfo();
      this.onGetUserList(1);
    }
  },
  methods: {
    onClearForm(formRefName) {
      this.$refs[formRefName].resetForm();
    },
    addRooms() {
      this.$router.push("/add-room/" + this.id);
    },
    gethotelInfo() {
      this.$api
        .webRequest({
          _method: "GET",
          _action: "hotel/" + this.id,
        })
        .then((res) => {
          this.hotel = res.info;

          this.roomCount = res?.info?.room?.length;
        })
        .catch(() => {});
    },

    save() {
      var method = "POST";
      var action = "/hotel";
      if (this.id) {
        method = "PUT";
        action = "hotel/" + this.id;
      }
      this.$api
        .webRequest({
          _method: method,
          _action: action,
          _body: this.hotel,
          _buttonId: "save-btn",
          _hide_loader: true,
        })
        .then((res) => {
          this.onClearForm("addEditHotel");
          this.$toast.success(res.message, { position: "top-right" });
          if(typeof this.file === "object"){
            this.uploadFile(res?.uuid);
          }
          this.$router.go(-1);
        })
        .catch((e) => {
          this.$toast.error(e.message, { position: "top-right" });
        });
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
      let files = e.target.files;
      this.file = files[0];
      if (e.target.files && e.target.files[0]) {
        var reader = new FileReader();
        reader.onload = function (e) {
          window.$("#img_hoder_1").attr("src", e.target.result);
        };
      }
      reader.readAsDataURL(e.target.files[0]);
    },
    OpenSelectImage(e) {
      e.stopImmediatePropagation();
      window.$("#AddPhoto").click();
    },
    uploadFile(id) {
      console.log("profile_image file", this.file);
      this.$api
        .uploadImageAPI({
          _action: "upload-thumbnail/" + id,
          _key: "image",
          _file: this.file,
        })
        .then((res) => {
          this.$toast.success(res.message, { position: "top-right" });
          this.emitter.emit("profile_image", res);
        })
        .catch((e) => {
          this.$toast.error(e.message, {
            postion: "top-right",
          });
        });
    },
    pageChange(page) {
      this.onGetUserList(page);
    },
    itemsPerPageChange() {
      this.itemsPerPage = this.$refs.rolePagination.itemsPerPage;
      this.onGetUserList(1);
    },
    reset() {
      this.filterObj = {
        keyword: "",
        offset: 1,
        sort_by: "admin_users.created_at",
        sort_order: "desc",
        row_per_page: 10,
        status: "",
      };
      this.onGetUserList(1);
    },
    retry() {
      this.onGetUserList(1);
    },
    onGetUserList(page, sortBy, orderBy) {
      // this.filterObj.status = status;
      this.filterObj.offset = page - 1;
      this.currentPage = page;
      this.filterObj.row_per_page = this.itemsPerPage;

      if (sortBy) {
        this.filterObj.sort_by = sortBy;
      }
      if (orderBy) {
        this.filterObj.sort_order = orderBy;
      }
      this.loader = true;
      this.list = [];
      var method = "GET";
      this.$api
        .webRequest({
          _method: method,
          _action: "hotel/" + this.id + "/rooms",
          _body: this.filterObj,
        })
        .then((res) => {
          this.loader = false;
          if (res.access.can_read == 0) {
            return this.$router.go(-1);
          }
          this.list = res.list;
          this.access = res.access;
          if (page == 1) {
            if (res.count != null && res.count > 0) {
              if (this.$refs.rolePagination) {
                this.$refs.rolePagination.setTotalCount(res.count);
              }
            } else {
              if (this.$refs.rolePagination) {
                this.$refs.rolePagination.setTotalCount(0);
              }
            }
          }
          if (!res.list || res.list.length <= 0) {
            if (this.$refs.errorComponent) {
              this.$refs.errorComponent.setTitle(
                "Sorry, There is no record found.",
                true
              );
            }
          } else {
            if (this.$refs.errorComponent) {
              if (this.$refs.errorComponent.isShowMessage()) {
                this.$refs.errorComponent.setTitle();
              }
            }
          }
          if (this.$refs.rolePagination) {
            this.$refs.rolePagination.currentPage = this.currentPage;
          }
        })
        .catch((e) => {
          this.$toast.error(e.message, { position: "top-right" });
          if (this.$refs.errorComponent) {
            this.$refs.errorComponent.setTitle();
          }
        });
    },
    sorting(e, sortBy) {
      var orderBy = "ASC";
      var className = "sorting_asc";
      var classes = e.target.className;
      if (classes.includes("sorting_asc")) {
        className = "sorting_desc";
      }

      $(".sorting_asc").removeClass("sorting_asc");
      $(".sorting_desc").removeClass("sorting_desc");

      if (className == "sorting_asc") {
        $(e.target).addClass("sorting_asc").removeClass("sorting_desc");
        orderBy = "ASC";
      } else if (className == "sorting_desc") {
        $(e.target).addClass("sorting_desc").removeClass("sorting_asc");
        orderBy = "DESC";
      }
      this.onGetUserList(1, sortBy, orderBy);
    },

    onDeleteUser() {
      var method = "DELETE";
      this.$api
        .webRequest({
          _method: method,
          _action: "user/" + this.delete_id,
        })
        .then((res) => {
          if (res) {
            this.$refs.deleteRole.closeModal();
            this.onGetUserList(1);
            this.$toast.success(res.message, {
              position: "top-right",
            });
          }
        })
        .catch((e) => {
          this.$refs.deleteRole.removeLoader();
          this.$toast.error(e.message, {
            position: "top-right",
          });
        });
    },
    addAdminUser() {
      this.$router.push("/add-user");
    },
    editHotelRoom(item) {
      this.$router.push("/edit-room/" + this.id + "/detail/" + item?.id);
    },
  },
};
</script>

<style>
.multiselect-tags-search {
  top: -1px !important;
}
</style>
