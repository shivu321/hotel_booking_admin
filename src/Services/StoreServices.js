import {
  createStore
} from "vuex";
const store = createStore({
  state() {
    return {
      title:"",
    };
  },
  mutations: {
    setTitle(state, payload) {
      state.title = payload;
    },
  },
  getters: {
    
    getTitle(state) {
      return state.title;
    },
  },
  actions: {},
});

export default store;