<template>
  <div>
    <div class="content-body">
      <div class="component-section no-code">
        <div class="row row-sm">
          <div class="col-lg-12">
            <div class="worker_serch_warp">
              <div class="row">
                <div class="col-lg-3 mb-2">
                  <div class="search-form position-relative">
                    <input
                      type="text"
                      class="form-control"
                      v-model="filterObj.keyword"
                      @keyup="onGetUserList(1)"
                      placeholder="Search"
                    />
                    <div class="input-group-prepend position-absolute">
                      <button class="" type="button" id="button-addon1">
                        <i class="fa fa-search" aria-hidden="true"></i>
                      </button>
                    </div>
                  </div>
                </div>
                <div class="col-lg-4 mb-2">
                  <a @click="onGetUserList(1)" class="btn btn-brand-01 mr-2"
                    >Search</a
                  >
                  <a @click="reset()" class="btn btn-brand-03 mr-2">Reset</a>
                </div>
                <div class="col-lg-5 mb-2 text-right">
                  <a
                    @click="addAdminUser()"
                    class="btn btn-brand-02"
                    v-if="access.can_create == 1"
                  >
                    + Add
                  </a>
                </div>
              </div>
            </div>
            <div class="card rounded-5">
              <div class="card-body p-3 p-lg-3">
                <div class="d-flex justify-content-end mb-3">
                  <button
                    class="btn btn-outline-primary btn-sm"
                    @click="isListView = !isListView"
                  >
                    <i
                      :class="isListView ? 'fas fa-th-large' : 'fas fa-list'"
                    ></i>
                    {{ isListView ? "Card View" : "List View" }}
                  </button>
                </div>
                <div class="row">
                  <div v-if="loader" class="col-12 text-center py-5">
                    <div
                      class="spinner-border spinner-color"
                      role="status"
                    ></div>
                  </div>

                  <div
                    v-for="item in list"
                    :key="item?.id"
                    class="col-12 mb-3"
                    :class="isListView ? '' : 'col-lg-4 col-md-6'"
                  >
                    <!-- Card View -->
                    <div
                      v-if="!isListView"
                      class="card h-100 shadow-sm border rounded-4"
                    >
                      <img
                        :src="item?.image || '/static/img/placeholder.png'"
                        class="card-img-top rounded-top-4"
                        alt="Hotel"
                        style="height: 200px; object-fit: cover"
                      />
                      <div class="card-body">
                        <h5 class="card-title">{{ item?.name }}</h5>
                        <p><strong>Address:</strong> {{ item?.address }}</p>
                        <p><strong>Country:</strong> {{ item?.country }}</p>
                        <p>
                          <strong>Status:</strong>
                          <span
                            :style="{
                              color:
                                item.status === 'ACTIVE'
                                  ? '#5CC82A'
                                  : '#DADADA',
                            }"
                          >
                            {{ $helperService.getTitleCase(item.status) }}
                          </span>
                        </p>

                        <div class="d-flex justify-content-end">
                          <a
                            title="Edit"
                            class="mx-2"
                            style="cursor: pointer"
                            @click="editHotel(item)"
                            v-if="
                              access.can_update == 1 &&
                              item.is_editable != 'N' &&
                              my_user_id != item.id
                            "
                          >
                            <i class="fas fa-edit"></i>
                          </a>
                          <a
                            title="View"
                            class="mx-2"
                            style="cursor: pointer"
                            @click="editHotel(item)"
                            v-else
                          >
                            <i class="fa-solid fa-eye"></i>
                          </a>
                          <a
                            title="Delete"
                            class="mx-2"
                            style="cursor: pointer"
                            v-if="
                              access.can_delete == 1 && my_user_id != item.id
                            "
                            @click="onDeleteEvent(item.uuid)"
                          >
                            <i class="fa fa-trash"></i>
                          </a>
                        </div>
                      </div>
                    </div>

                    <!-- List View -->
                    <div
                      v-else
                      class="d-flex flex-column flex-md-row border rounded-4 shadow-sm overflow-hidden"
                    >
                      <img
                        :src="item?.image || '/static/img/placeholder.png'"
                        class="img-fluid"
                        style="width: 250px; height: 100%; object-fit: cover"
                        alt="Hotel"
                      />

                      <div class="p-3 flex-grow-1">
                        <h5 class="mb-2">{{ item?.name }}</h5>
                        <p class="mb-1">
                          <strong>Address:</strong> {{ item?.address }}
                        </p>
                        <p class="mb-1">
                          <strong>Country:</strong> {{ item?.country }}
                        </p>
                        <p>
                          <strong>Status:</strong>
                          <span
                            :style="{
                              color:
                                item.status === 'ACTIVE'
                                  ? '#5CC82A'
                                  : '#DADADA',
                            }"
                          >
                            {{ $helperService.getTitleCase(item.status) }}
                          </span>
                        </p>
                        <div class="d-flex justify-content-end mt-2">
                          <a
                            title="Edit"
                            class="mx-2"
                            style="cursor: pointer"
                            @click="editHotel(item)"
                            v-if="
                              access.can_update == 1 &&
                              item.is_editable != 'N' &&
                              my_user_id != item.id
                            "
                          >
                            <i class="fas fa-edit"></i>
                          </a>
                          <a
                            title="View"
                            class="mx-2"
                            style="cursor: pointer"
                            @click="editHotel(item)"
                            v-else
                          >
                            <i class="fa-solid fa-eye"></i>
                          </a>
                          <a
                            title="Delete"
                            class="mx-2"
                            style="cursor: pointer"
                            v-if="
                              access.can_delete == 1 && my_user_id != item.id
                            "
                            @click="onDeleteEvent(item.uuid)"
                          >
                            <i class="fa fa-trash"></i>
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>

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
    <ConfirmationModal @remove="onDeleteUser" ref="deleteHotel" />
  </div>
</template>
<script>
import Pagination from "@/components/Pagination";
import ErrorComponent from "@/components/ErrorComponent";
import $ from "jquery";
import ConfirmationModal from "@/components/ConfirmationModal.vue";
export default {
  name: "ManageHotel",
  components: {
    Pagination,
    ErrorComponent,
    ConfirmationModal,
  },
  data() {
    return {
      isListView: true,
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
        sort_by: "hotels.created_at",
        sort_order: "desc",
        row_per_page: 10,
        status: "",
      },
      delete_id: "",
      my_user_id: "",
      statusOption: [
        {
          title: "Active",
          value: "ACTIVE",
        },
        {
          title: "Inactive",
          value: "INACTIVE",
        },
      ],
      loader: false,
      userType: [],
    };
  },
  computed: {},
  mounted() {
    this.$storeService.commit("setTitle", "Hotel Management");
    this.my_user_id = localStorage.getItem("my_user_id");
    this.onGetUserList(1);
  },
  methods: {
    onDeleteEvent(id) {
      this.delete_id = id;
      this.$refs.deleteHotel.showModal(
        "Confirmation",
        "Are you sure you want to delete?"
      );
    },
    addAdminUser() {
      this.$router.push("/add-hotel");
    },
    editHotel(item) {
      this.$router.push("/edit-hotel/" + item?.uuid);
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
        sort_by: "hotels.created_at",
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
          _action: "hotels",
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
            this.$refs.deleteHotel.closeModal();
            this.onGetUserList(1);
            this.$toast.success(res.message, {
              position: "top-right",
            });
          }
        })
        .catch((e) => {
          this.$refs.deleteHotel.removeLoader();
          this.$toast.error(e.message, {
            position: "top-right",
          });
        });
    },
  },
};
</script>
