<template>
  <div class="container py-2 booking-details-page">
    <div class="worker_serch_warp">
      <div class="d-flex row justify-content-between">
        <div class="col-md-12 pr-2">
          <h2 class="content-title">
            <a @click="$router.go(-1)" style="cursor: pointer"
              ><i class="fa-angle-left fas mr-2"></i
              ><span>Booking Details</span>
            </a>
          </h2>
        </div>
      </div>
    </div>

    <!-- Hotel Info -->
    <div class="row mb-4">
      <div class="col-md-12">
        <div class="card modern-card h-100">
          <div class="row g-0">
            <!-- Image Column -->
            <div class="col-md-4">
              <img
                :src="booking?.hotel?.image"
                class="img-fluid h-100 object-fit-cover rounded-start"
                alt="Hotel Image"
              />
            </div>

            <!-- Content Column -->
            <div class="col-md-8">
              <div class="card-body">
                <h4 class="mb-2">{{ booking?.hotel?.name }}</h4>
                <p class="text-muted mb-3">
                  <i class="bi bi-geo-alt"></i> {{ booking?.hotel?.address }}
                </p>
                <div class="info-group">
                  <p>
                    <strong>Check-in:</strong>
                    <span class="text-muted mx-3">{{
                      booking?.from_date
                    }}</span>
                  </p>
                  <p>
                    <strong>Check-out:</strong
                    ><span class="text-muted mx-3">{{ booking?.to_date }}</span>
                  </p>
                  <p>
                    <strong>Nights:</strong>
                    <span class="text-muted mx-3">{{
                      $helperService.calculateNoOfNight(
                        booking?.from_date,
                        booking?.to_date
                      )
                    }}</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Guest Info & Room Info -->
    <div class="row mb-4">
      <div class="col-md-6 mb-3">
        <div class="card modern-card h-100">
          <div class="card-body">
            <h4 class="mb-3">Guest Information</h4>
            <p>
              <strong>Name:</strong
              ><span class="text-muted mx-3"> {{ booking?.user?.name }}</span>
            </p>
            <p>
              <strong>Email:</strong>
              <span class="text-muted mx-3">
                <a :href="`mailto:${booking?.user?.email}`">{{
                  booking?.user?.email
                }}</a></span
              >
            </p>
          </div>
        </div>
      </div>
      <!-- Room Info with Carousel -->
      <div class="col-md-6 mb-3">
        <div class="card modern-card h-100">
          <div class="row g-0 h-100 align-items-stretch">
            <!-- Carousel Image Section -->
            <div class="col-md-4 h-100">
              <div
                :id="`roomCarousel`"
                class="carousel slide h-100"
                data-bs-ride="carousel"
              >
                <div class="carousel-inner h-100 rounded-start">
                  <div
                    v-for="(img, idx) in booking?.room?.images"
                    :key="idx"
                    :class="['carousel-item', { active: idx === 0 }]"
                  >
                    <img
                      :src="img?.image"
                      class="d-block w-100 h-100 object-fit-cover"
                      alt="Room Image"
                    />
                  </div>
                </div>
              </div>
            </div>

            <!-- Room Content -->
            <div class="col-md-8 h-100">
              <div
                class="card-body d-flex flex-column justify-content-center h-100"
              >
                <h4 class="mb-3">Room Info</h4>
                <p>
                  <strong>Room Type:</strong
                  ><span class="text-muted mx-3">
                    {{ booking?.room?.title }}
                  </span>
                </p>
                <p>
                  <strong>Description:</strong>
                  <span class="text-muted mx-3">
                    {{ booking?.room?.description || "Assigned at check-in" }}
                  </span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Booking Summary & Price -->
    <div class="row mb-5">
      <div class="col-md-6 mb-3">
        <div class="card modern-card h-100">
          <div class="card-body">
            <h4 class="mb-3">Booking Summary</h4>
            <p>
              <strong>Booking ID:</strong> <code>{{ booking?.id }}</code>
            </p>
            <p>
              <strong>Status:</strong>
              <span
                :class="`badge px-3 py-2 rounded-pill ${
                  booking?.status === 'Confirmed'
                    ? 'bg-success-subtle text-success'
                    : 'bg-warning-subtle text-warning'
                }`"
              >
                {{ booking?.status }}
              </span>
            </p>
            <p>
              <strong>Payment Mode:</strong>
              <span class="text-capitalize"
                ><span class="text-muted mx-3"> Online / UPI </span></span
              >
            </p>
            <p v-if="booking?.action_by !== null">
              <strong>Action By:</strong>
              <span class="text-capitalize"
                ><span class="text-muted mx-3"> {{ booking?.action_by?.name }}</span></span
              >
            </p>
            <p v-if="booking?.narration !== null">
              <strong>Reason:</strong>
              <span class="text-capitalize"
                ><span class="text-muted mx-3"> {{ booking?.narration }}</span></span
              >
            </p>
          </div>
        </div>
      </div>
      <div class="col-md-6 mb-3">
        <div class="card modern-card h-100">
          <div class="card-body">
            <h4 class="mb-3">Price Breakdown</h4>
            <ul class="list-group list-group-flush modern-list">
              <li class="list-group-item d-flex justify-content-between">
                <span>Base Price</span>
                <span>{{
                  $helperService.getFormattedCurrency(
                    booking?.transaction?.sub_total
                  )
                }}</span>
              </li>
              <li class="list-group-item d-flex justify-content-between">
                <span>Tax</span>
                <span>{{
                  $helperService.getFormattedCurrency(
                    booking?.transaction?.tax_amount
                  )
                }}</span>
              </li>
              <li
                class="list-group-item d-flex justify-content-between fw-bold total-row"
              >
                <span>Total</span>
                <span class="text-success">{{
                  $helperService.getFormattedCurrency(
                    booking?.transaction?.grand_total
                  )
                }}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>

    <!-- Back Button -->
    <div class="text-center mt-4">
      <button
        v-if="booking?.status === 'PENDING'"
        class="btn btn-success px-4 py-2 rounded-pill me-2"
        style="min-width: 150px"
        @click="onConfirmation('CONFIRMED')"
      >
        <i class="bi bi-arrow-left me-2"></i> Confirm
      </button>
      <button
        v-if="booking?.status === 'PENDING'"
        class="btn btn-danger px-4 py-2 rounded-pill mx-2"
        style="min-width: 150px; height: 31px !important"
        @click="openRejectModal('CANCELLED')"
      >
        <i class="bi bi-arrow-left me-2"></i> Reject
      </button>
    </div>
  </div>
  <div class="modal fade wb-modal-wrapper" id="rejectBooking" tabindex="-1" role="dialog" aria-labelledby="rejectBooking"
  aria-hidden="true" style="pointer-events: none">
  <div class="modal-dialog modal-dialog-centered modal-md" role="document">
    <div class="modal-content">
      <a class="close mr-3 mt-3 text-right" @click="closeModal()" aria-label="Close">
          <i class="fa fa-times-circle" aria-hidden="true"></i>
      </a>
      <div class="modal-header justify-content-center">
        <h5 class="modal-title font-22">
          <span>Reject Booking</span>
        </h5>
      </div>

      <Form @submit="onRejectBooking" ref="frmRejectBooking" class="columns column is-multiline is-12">
        <div class="modal-body form-style pb-0 px-lg-5">
          <div class="form-group">
            <label for="rejection_reason">Rejection Reason <span class="text-danger">*</span></label>
            <Field
              as="textarea"
              id="rejection_reason"
              name="rejection_reason"
              v-model="narration"
              class="form-control"
              rows="4"
              rules="required"
              placeholder="Please provide reason for rejection"
            />
            <ErrorMessage name="rejection_reason" class="validation-msg" />
          </div>
        </div>

        <div class="modal-footer border-0 justify-content-center mb-3">
          <button id="cancel-btn" @click="closeModal()" type="button"
            class="btn btn-brand-01 wb-cancel-btn wb_disable_btn mr-lg-3 mr-2">
            Cancel
          </button>
          <button type="submit" class="btn btn-brand-01 wb-save-btn" id="confirm-reject">
            Confirm Reject
          </button>
        </div>
      </Form>
    </div>
  </div>
</div>
  <ConfirmationModal
    @remove="onConfirmationBooking"
    ref="confirmationStatus"
  />
</template>

<script>
import ConfirmationModal from "@/components/ConfirmationModal.vue";
import { Form, Field, ErrorMessage } from "vee-validate";
export default {
  name: "BookingDetails",
  components: {
    ConfirmationModal,
       Form,
    Field,
    ErrorMessage,
  },
  data() {
    return {
      id: this.$route.params.id,
      booking: {},
      status: "",
      narration: "",
    };
  },
  mounted() {
    this.getHotelDetails();
  },
  methods: {
    onClearForm(formRefName) {
      this.$refs[formRefName].resetForm();
    },
    openRejectModal(status) {
      this.status = status;
      window.$('#rejectBooking').modal('show')
    },
    closeModal() {
      this.status = "";
      this.narration = "";
      window.$('#rejectBooking').modal('hide');
      this.onClearForm("frmRejectBooking");
    },
    onConfirmation(status) {
      this.status = status;
      if (status === "CONFIRMED") {
        this.$refs.confirmationStatus.showModal(
          "Confirmation",
          "Are you sure you want to confirm?"
        );
      }
     
    },
    getHotelDetails() {
      this.$api
        .webRequest({
          _method: "GET",
          _action: "booking-detail/" + this.id,
        })
        .then((res) => {
          this.booking = res.info;
        })
        .catch((e) => {
          this.$toast.error(e.message, {
            position: "top-right",
          });
        });
    },
    onConfirmationBooking() {
      var method = "POST";
      this.$api
        .webRequest({
          _method: method,
          _action: "update/" + this.id + "/status",
          _body: { status: this.status },
        })
        .then((res) => {
          if (res) {
            this.$refs.confirmationStatus.closeModal();
            this.$router.go(-1);
            this.status = "";
            this.$toast.success(res.message, {
              position: "top-right",
            });
          }
        })
        .catch((e) => {
          this.$refs.confirmationStatus.removeLoader();
          this.$toast.error(e.message, {
            position: "top-right",
          });
        });
    },
    onRejectBooking() {
      var method = "POST";
      this.$api
        .webRequest({
          _method: method,
          _action: "update/" + this.id + "/status",
          _body: { status: this.status,narration:this.narration },
        })
        .then((res) => {
          if (res) {
            this.status = "";
            this.narration = "";
            this.closeModal();
            this.$toast.success(res.message, {
              position: "top-right",
            });
          }
        })
        .catch((e) => {
          this.$refs.confirmationStatus.removeLoader();
          this.$toast.error(e.message, {
            position: "top-right",
          });
        });
    },
  },
};
</script>

<style scoped>
.booking-details-page {
  background-color: #f8f9fa;
  min-height: 100vh;
}

.heading-title {
  font-weight: 600;
  font-size: 2rem;
}

.modern-card {
  border: none;
  border-radius: 16px;
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.08);
  transition: all 0.3s ease;
}

.modern-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.12);
}

.hotel-img {
  height: 200px;
  object-fit: cover;
  border-top-left-radius: 16px;
  border-top-right-radius: 16px;
}

.total-row {
  font-size: 1.1rem;
}

.modern-list .list-group-item {
  background-color: transparent;
  border: none;
  padding-left: 0;
  padding-right: 0;
}

.info-group p {
  margin-bottom: 0.5rem;
}
.object-fit-cover {
  object-fit: cover;
}

.carousel-inner,
.carousel-item,
.carousel-item img {
  height: 100%;
}
</style>
