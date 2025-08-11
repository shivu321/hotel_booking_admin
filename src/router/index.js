import { createWebHistory, createRouter } from "vue-router";
import Login from "@/Views/Onboarding/login.vue";
import Dashboard from "@/Views/Onboarding/dashboard.vue";
import Profile from "@/Views/Profile/index.vue";
import ForgetPassword from "@/Views/Onboarding/forgetPassword.vue";
import ResetPassword from "@/Views/Onboarding/resetPassword.vue";
import MainView from "@/Views/main.vue";
import RoleManagement from "@/Views/RoleManagement/index.vue";
import ViewRole from "@/Views/RoleManagement/addEdit.vue";
import EditRole from "@/Views/RoleManagement/addEdit.vue";
import AddRole from "@/Views/RoleManagement/addEdit.vue";
import Admins from "@/Views/ManageUsers/index.vue";
import AddUser from "@/Views/ManageUsers/addEdit.vue";
import editUser from "@/Views/ManageUsers/addEdit.vue";
import Bookings from "@/Views/ManageBookings/index.vue";
import Hotels from "@/Views/ManageHotel/index.vue";
import AddHotel from "@/Views/ManageHotel/addEdit.vue";
import EditHotel from "@/Views/ManageHotel/addEdit.vue";
import AddHotelRoom from "@/Views/ManageHotel/addEditRoom.vue";
import EditHotelRoom from "@/Views/ManageHotel/addEditRoom.vue";
import BookingDetail from "@/Views/ManageBookings/details.vue";
import Transaction from "@/Views/ManageTransaction/index.vue";
import TransactionDetail from "@/Views/ManageTransaction/details.vue";
import NotFound from "@/Views/NotFound.vue";

const routes = [
  {
    path: "/",
    redirect: "/login",
  },
  {
    path: "/login",
    name: "Login",
    component: Login,
  },

  {
    path: "/forget-password",
    name: "ForgetPassword",
    component: ForgetPassword,
  },
  {
    path: "/reset-password/:token",
    name: "ResetPassword",
    component: ResetPassword,
  },
  {
    path: "",
    name: "Main",
    component: MainView,
    meta: {
      requiresAuth: true,
    },
    children: [
      {
        path: "/:pathMatch(.*)*", 
        name: "NotFound",
        component: NotFound,
      },
      {
          path: "/profile",
          name: "ProfileSection",
          component: Profile,
      },
      {
          path: "/dashboard",
          name: "Dashboard",
          component: Dashboard,
      },
      {
        path: "/view-role/:id",
        name: "ViewRole",
        component: ViewRole,
      },
      {
        path: "/edit-role/:id",
        name: "EditRole",
        component: EditRole,
      },
      {
        path: "/add-role",
        name: "AddRole",
        component: AddRole,
      },
      {
        path: "/manage-roles",
        name: "RoleManagement",
        component: RoleManagement,
      },
      {
        path: "/manage-users",
        name: "AdminManagement",
        component: Admins,
      },
      {
        path: "/edit-user/:id",
        name: "EditUser",
        component: editUser,
      },
      {
        path: "/add-user",
        name: "AddUser",
        component: AddUser,
      },
      {
        path: "/manage-hotel",
        name: "ManageHotel",
        component: Hotels,
      },
      {
        path: "/add-hotel",
        name: "AddHotel",
        component: AddHotel,
      },
      {
        path: "/edit-hotel/:id",
        name: "EditHotel",
        component: EditHotel,
      },
      {
        path: "/add-room/:id",
        name: "AddHotelRoom",
        component: AddHotelRoom,
      },
      {
        path: "/edit-room/:id/detail/:room_id",
        name: "EditHotelRoom",
        component: EditHotelRoom,
      },
       {
        path: "/manage-booking",
        name: "Bookings",
        component: Bookings,
      },
       {
        path: "/booking-detail/:id",
        name: "BookingDetail",
        component: BookingDetail,
      },
      {
        path: "/manage-transaction",
        name: "Transaction",
        component: Transaction,
      },
      {
        path: "/transaction-detail/:id",
        name: "TransactionDetail",
        component: TransactionDetail,
      },
    ],
  },
];
const router = createRouter({
  history: createWebHistory(),
  routes,
});
router.beforeEach((to, from, next) => {
  if (to.matched.some((record) => record.meta.requiresAuth)) {
    if (localStorage.getItem("access_token") == null) {
      next({
        path: "/login",
        params: {
          nextUrl: to.fullPath,
        },
      });
    } else {
      next();
    }
  } else {
    if (to.path === "") {
      if (localStorage.getItem("access_token") != null) {
        next({
          path: "/",
          params: {
            nextUrl: to.fullPath,
          },
        });
      } else {
        next();
      }
    } else {
      next();
    }
  }
});

export default router;
