/* Mock adapter. Replace with authenticated backend calls when n8n is connected. */
window.API_CONFIG = { mode:"demo", baseUrl:"", requestTimeoutMs:10000 };
window.RestaurantAPI = {
  async getDashboardMetrics(){return window.AppStore.metrics();}, async getOrders(){return window.AppStore.state.orders;},
  async updateOrderStatus(orderId,status){return window.AppStore.updateOrder(orderId,{status});}, async getMenuItems(){return window.AppStore.state.menu;},
  async saveMenuItem(item){return window.AppStore.saveMenuItem(item);}, async getCustomers(){return window.AppStore.customers();},
  async getConversations(){return window.AppStore.state.conversations;}, async sendMessage(customerId,message){return window.AppStore.sendMessage(customerId,message);},
  async getBotSettings(){return window.AppStore.state.settings;}, async saveBotSettings(settings){return window.AppStore.saveSettings(settings);},
  async testIntegration(){return {ok:false,mode:"demo",message:"Demo mode — no live integration configured."}}
};
