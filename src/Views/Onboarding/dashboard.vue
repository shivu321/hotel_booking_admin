<template>
  <div>
    <div class="content-body">
      <div class="container-fluid px-0">
        <div class="row my-3">
          <div class="col-lg-4 col-sm-6">
            <div class="dsh-box1 text-center" style="cursor: pointer">
              <i class="fa fa-bed" aria-hidden="true"></i>
              <p>Total Hotel</p>
              <div class="value">{{ total_hotel }}</div>
            </div>
          </div>

          <div class="col-lg-4 col-sm-6">
            <div class="dsh-box2 text-center" style="cursor: pointer">
              <i class="fa fa-chain-broken" aria-hidden="true"></i>
              <p>Total Booking</p>
              <div class="value">{{ total_booking }}</div>
            </div>
          </div>

          <div class="col-lg-4 col-sm-6">
            <div class="dsh-box4 text-center" style="cursor: pointer">
              <i class="fa fa-user-secret" aria-hidden="true"></i>
              <p>Total User</p>
              <div class="value"> {{ total_user }}</div>
            </div>
          </div>
        </div>

        <div class="row my-4">
          <div class="col-lg-12 mb-2">
            <h3>Analytics</h3>
          </div>

          <div class="col-lg-4 col-sm-6">
            <div class="white-box">
              <h5>All in One</h5>
              <div class="card-body">
                <canvas id="allInOne"></canvas>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import Chart from "chart.js/auto";

export default {
  name: "DashBoard",
  data() {
    return {
      total_hotel: 0,
      total_user: 0,
      total_booking: 0,
      dashboardGraph: [
        { title: "Hotel", count: 150 },
        { title: "Booking", count: 100 },
        { title: "User", count: 70 },
      ],
    };
  },
  mounted() {
    this.getDashboard();
  },
  methods: {
    openFilterOption() {
      alert("Filter clicked");
    },
    resetFilter() {
      alert("Reset clicked");
    },
    getDashboard() {
      this.$api
        .webRequest({
          _method: "GET",
          _action: "get-dashboard",
        })
        .then((res) => {
          this.dashboardGraph = res?.info?.lists;
          this.total_hotel = res?.info?.total_hotel;
          this.total_booking = res?.info?.total_booking;
          this.total_user = res?.info?.total_user;
          if (res?.info?.lists?.length > 0) {
            this.renderLoanCategoriesChart(res?.info?.lists);
          } else {
            this.renderLoanCategoriesChart(this.dashboardGraph);
          }
          console.log("the value", res?.info);
        })
        .catch((e) => {
          this.$toast.error(e.message, {
            position: "top-right",
          });
        });
    },
    renderLoanCategoriesChart(list) {
      const titles = list.map((c) => `${c.title} (#${c.count} `);
      const dataValues = list.map((c) => c.count);

      const ctx = document.getElementById("allInOne").getContext("2d");
      new Chart(ctx, {
        type: "doughnut",
        data: {
          labels: titles,
          datasets: [
            {
              data: dataValues,
              backgroundColor: ["#bfe6f3", "#4077b3", "#7dcf8a"],
              hoverOffset: 4,
            },
          ],
        },
        options: {
          responsive: true,
          plugins: {
            tooltip: {
              callbacks: {
                label: (tooltipItem) => {
                  const item = list[tooltipItem.dataIndex];
                  return `#${item.count} `;
                },
              },
            },
          },
        },
      });
    },
  },
};
</script>

<style scoped>
.value {
  font-size: 1.5rem;
  font-weight: bold;
}
.white-box {
  background: white;
  padding: 20px;
  border-radius: 8px;
  box-shadow: 0 0 8px rgba(0, 0, 0, 0.1);
}
</style>
