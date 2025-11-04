module.exports = (sequelize, DataTypes) => {
  const ChatMessage = sequelize.define("ChatMessage", {
    content: { type: DataTypes.TEXT, allowNull: true },
    file_url: { type: DataTypes.STRING, allowNull: true },
    is_read: { type: DataTypes.BOOLEAN, defaultValue: false },
  });

  ChatMessage.associate = (models) => {
    ChatMessage.belongsTo(models.User, { as: "sender", foreignKey: "sender_id" });
    ChatMessage.belongsTo(models.User, { as: "receiver", foreignKey: "receiver_id" });
  };

  return ChatMessage;
};
