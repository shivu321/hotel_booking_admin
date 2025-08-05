<template>
  <div class="content-body">
    <div class="worker_serch_warp">
      <div class="d-flex row justify-content-between">
        <div class="col-md-12 pr-2">
          <h2 class="content-title">
            <a @click="$router.go(-1)" style="cursor: pointer"
              ><i class="fa-angle-left fas mr-2"></i
              ><span v-if="!this.id">Add User</span>
              <span v-else>Edit User</span>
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
          data-vv-scope="frmAddUser"
          ref="addEditUser"
        >
          <div class="col-lg-12">
            <div class="card rounded-5">
              <div class="card-body p-3 p-lg-3">
                <div class="row">
                  <div class="col-lg-4 mb-4">
                    <label> Name <span class="text-danger">*</span> </label>
                    <Field
                      name="name"
                      v-model="user.name"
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
                      v-model="user.email"
                      type="email"
                      autoComplete="off"
                      placeholder="Email"
                      autocapitalize="false"
                    />
                    <ErrorMessage name="email" class="validation-msg" />
                  </div>
                </div>
                <div class="row">
                  <div class="col-lg-4 mb-4">
                    <label> Role <span class="text-danger">*</span> </label>
                    <Field
                      v-slot="{ field }"
                      name="role_id"
                      rules="required:role,true"
                      :validateOnInput="true"
                      v-model="user.role_id"
                    >
                      <Multiselect
                        v-bind="field"
                        ref="role_id_multiselect"
                        trackBy="name"
                        rules="required"
                        label="role_name"
                        valueProp="id"
                        placeholder="Select user role"
                        class="form-control"
                        v-model="user.role_id"
                        :options="roles"
                        :searchable="true"
                        :createOption="true"
                      />
                    </Field>
                    <ErrorMessage name="role_id" class="validation-msg" />
                  </div>
                  <div class="col-lg-4 mb-4">
                    <label> Status <span class="text-danger">*</span> </label>
                    <Field
                      v-slot="{ field }"
                      name="status"
                      rules="required:status,true"
                      :validateOnInput="true"
                      v-model="user.status"
                    >
                      <select
                        v-bind="field"
                        class="form-control"
                        v-model="user.status"
                      >
                        <option value="ACTIVE">Active</option>
                        <option value="INACTIVE">Inactive</option>
                      </select>
                    </Field>
                    <ErrorMessage name="status" class="validation-msg" />
                  </div>
                  <div class="col-lg-4 mb-4" v-if="!this.id">
                    <div class="form-group">
                      <label for="password"
                        >Password <span class="text-danger">*</span></label
                      >
                      <div class="login-field" id="show_hide_password">
                        <Field
                          name="password"
                          type="password"
                          id="password"
                          v-model="user.password"
                          class="form-control"
                          rules="required|password"
                          :validateOnInput="true"
                          placeholder="Password"
                          autocapitalize="false"
                        />
                        <i
                          id="button"
                          alt=""
                          class="fa fa-eye-slash show-icon"
                          style="top: 15px !important"
                        ></i>
                      </div>
                      <ErrorMessage name="password" class="validation-msg" />
                    </div>
                  </div>
                  <div class="col-lg-4 mb-4" v-if="!this.id">
                    <div class="form-group">
                      <label for="conf_password"
                        >Confirm Password
                        <span class="text-danger">*</span></label
                      >
                      <div class="login-field" id="show_hide_password_2">
                        <Field
                          name="confirm_password"
                          type="password"
                          id="conf_password"
                          v-model="user.confirm_password"
                          v-on:keydown.space="$event.preventDefault()"
                          rules="required:confirm password|confirmed:@password"
                          class="form-control"
                          :validateOnInput="true"
                          placeholder="Confirm Password"
                          autocomplete="off"
                          autocapitalize="false"
                        />
                        <i
                          id="button"
                          alt=""
                          class="fa fa-eye-slash show-icon"
                          style="top: 15px !important"
                        ></i>
                      </div>
                      <ErrorMessage
                        name="confirm_password"
                        class="validation-msg"
                      />
                    </div>
                  </div>
                </div>
                <div class="row">
                  <div class="col-lg-12 text-right" v-if="this.id">
                    <a
                      href="javascript:void(0)"
                      @click="openChangePassModal()"
                      class="change-pass"
                      >Change Password</a
                    >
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
                  v-if="showButton"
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
</template>
<style>
.multiselect-tags-search {
  top: -1px !important;
}
</style>
<script>
import $ from "jquery";
import Multiselect from "@vueform/multiselect";
import "@vueform/multiselect/themes/default.css";
import { Form, Field, ErrorMessage } from "vee-validate";
export default {
  name: "AddEdit",
  components: {
    Multiselect,
    Form,
    Field,
    ErrorMessage,
  },
  data() {
    return {
      id: this.$route.params.id,
      iti_1: undefined,
      user: {
        name: "",
        email: "",
        role_id: "",
        password: "",
        confirm_password: "",
        status: "ACTIVE",
      },
      passwordFieldType: "password",
      image: "/static/img/password.svg",
      selected_role: null,
      changePassword: {
        password: "",
        confirm_password: "",
      },
      roles: [],
      role_ids: [],
      changePasswordFlag: false,
      showButton: true,
      my_user_id: "",
      selectedRole: null,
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
    this.getRoleList();
    if (this.id) {
      this.getUserInfo();
    }
  },
  methods: {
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
    getUserInfo() {
      this.$api
        .webRequest({
          _method: "GET",
          _action: "user/" + this.id,
        })
        .then((res) => {
          this.user = res.info;
          this.accesses = res?.info?.roles;

          if (res.info.role) {
            this.user.role_id = res.info.role.id;
          }
        })
        .catch(() => {});
    },

    getRoleList(role_id) {
      this.roles = [];
      this.$api
        .webRequest({
          _method: "GET",
          _action: "roles-dd",
          _body: {},
        })
        .then((res) => {
          this.roles = res.list;
          if (role_id) {
            this.selectedRole = role_id;
          }
        })
        .catch(() => {});
    },
    save() {
      var obj = {
        name: this.user.name,
        email: this.user.email,
        password: this.user.password,
        role_id: this.user.role_id,
        status: this.user.status,
      };
      console.log("Final OBJ :", obj);

      var method = "POST";
      var action = "/user";
      if (this.id) {
        method = "PUT";
        action = "user/" + this.id;
      }
      this.$api
        .webRequest({
          _method: method,
          _action: action,
          _body: obj,
          _buttonId: "save-btn",
          _hide_loader: true,
        })
        .then((res) => {
          this.onClearForm("addEditUser");
          this.$toast.success(res.message, { position: "top-right" });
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
          _action: "user/password/" + this.id + "/set",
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
  },
};
</script>

<style>
.multiselect-tags-search {
  top: -1px !important;
}
</style>
