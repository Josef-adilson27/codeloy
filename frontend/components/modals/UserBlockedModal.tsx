"use client";

import React from "react";
import { FiSlash } from "react-icons/fi";
import ModalWrapper from "./ModalWrapper";

const UserBlockedModal = () => {
  return (
    <ModalWrapper
      onClose={() => {}}
      title="Аккаунт заблокирован"
      icon={FiSlash}
      tone="danger"
      size="sm"
      disableClose
      hideCloseButton
    >
      <p className="text-sm text-gray-300 leading-relaxed">
        Доступ к вашему аккаунту ограничен администратором платформы. Для
        выяснения деталей обратитесь в службу поддержки.
      </p>
    </ModalWrapper>
  );
};

export default UserBlockedModal;
