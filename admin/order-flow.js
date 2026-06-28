const OrderFlowEngine = {
  getChannels: async () => {
    try {
      const res = await fetch('../data/channels.json');
      return await res.json();
    } catch (e) {
      console.error("Failed to load channels config", e);
      return null;
    }
  },

  calculateOrderProfit: (order, channelsConfig) => {
    const channel = channelsConfig.channels.find(c => c.id === order.channel);
    const config = channelsConfig.defaultConfig;
    
    // Revenue
    const revenue = order.amount;
    
    // Costs
    const totalSourcingCost = order.items.reduce((sum, item) => sum + (item.cost * item.qty), 0);
    const commission = revenue * (channel.commissionRate || 0);
    const gatewayFee = revenue * (channel.gatewayFee || 0);
    
    // GST (assumes revenue includes GST, we extract the tax portion)
    const gstRate = config.gstRate;
    const gstAmount = revenue - (revenue / (1 + gstRate));
    
    // Shipping & Packaging
    const shipping = order.shippingCost || 0;
    const packaging = order.packagingCost || 0;
    
    // Ads & RTO buffer
    // Simplification for demo: Ads cost only applies to 'own' channel
    const adsCost = channel.type === 'own' ? config.defaultAdSpend : 0;
    
    // Total Cost
    const totalCost = totalSourcingCost + commission + gatewayFee + gstAmount + shipping + packaging + adsCost;
    const netProfit = revenue - totalCost;
    const profitMargin = (netProfit / revenue) * 100;

    return {
      revenue,
      totalSourcingCost,
      commission,
      gatewayFee,
      gstAmount,
      shipping,
      packaging,
      adsCost,
      totalCost,
      netProfit,
      profitMargin
    };
  },

  updateOrderStatus: (orderId, newStatus) => {
    let orders = JSON.parse(localStorage.getItem('tinyexports_orders') || '[]');
    let order = orders.find(o => o.id === orderId);
    if (order) {
      order.status = newStatus;
      localStorage.setItem('tinyexports_orders', JSON.stringify(orders));
      return true;
    }
    return false;
  }
};
