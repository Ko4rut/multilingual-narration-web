"use client";

/**
 * State cho danh sách và xem membership của package.
 * Đổi lựa chọn sẽ vô hiệu hóa kết quả detail request cũ.
 */
import { useCallback, useEffect, useRef, useState } from "react";

import {
  loadOfflinePackageItemsAction,
  loadOfflinePackageManagementAction,
} from "../actions";
import type {
  OfflinePackage,
  OfflinePackageItem,
  OfflinePackageManagementData,
} from "../types";

const EMPTY_DATA: OfflinePackageManagementData = {
  packages: [],
  regions: [],
  languages: [],
  categories: [],
};

export function useOfflinePackageManagement() {
  const [data, setData] = useState<OfflinePackageManagementData>(EMPTY_DATA);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [version, setVersion] = useState(0);

  const [selectedPackage, setSelectedPackage] = useState<OfflinePackage | null>(null);
  const [isDetailOpen, setDetailOpen] = useState(false);
  const [items, setItems] = useState<OfflinePackageItem[]>([]);
  const [isLoadingItems, setLoadingItems] = useState(false);
  const [itemsError, setItemsError] = useState<string | null>(null);
  const detailRequestId = useRef(0);

  useEffect(function loadManagement() {
    let active = true;

    void loadOfflinePackageManagementAction()
      .then(function applyManagement(result) {
        if (!active) {
          return;
        }
        if (result.data === null) {
          setLoadError(result.error ?? "Unable to load offline packages.");
          return;
        }
        setData(result.data);
      })
      .catch(function handleManagementError() {
        if (active) {
          setLoadError("Unable to load offline packages.");
        }
      })
      .finally(function finishManagement() {
        if (active) {
          setIsLoading(false);
        }
      });

    return function cancelManagement() {
      active = false;
    };
  }, [version]);

  const refresh = useCallback(function refresh() {
    setIsLoading(true);
    setLoadError(null);
    setVersion(function nextVersion(current) {
      return current + 1;
    });
  }, []);

  function openPackageDetails(packageRecord: OfflinePackage) {
    const requestId = ++detailRequestId.current;
    setSelectedPackage(packageRecord);
    setItems([]);
    setItemsError(null);
    setLoadingItems(true);
    setDetailOpen(true);

    void loadOfflinePackageItemsAction(packageRecord.id)
      .then(function applyItems(result) {
        if (requestId !== detailRequestId.current) {
          return;
        }
        if (result.data === null) {
          setItemsError(result.error ?? "Unable to load package items.");
          return;
        }
        setItems(result.data);
      })
      .catch(function handleItemsError() {
        if (requestId === detailRequestId.current) {
          setItemsError("Unable to load package items.");
        }
      })
      .finally(function finishItems() {
        if (requestId === detailRequestId.current) {
          setLoadingItems(false);
        }
      });
  }

  function changeDetailsOpen(open: boolean) {
    setDetailOpen(open);
    if (!open) {
      detailRequestId.current += 1;
      setSelectedPackage(null);
    }
  }

  return {
    data,
    isLoading,
    loadError,
    refresh,
    selectedPackage,
    isDetailOpen,
    items,
    isLoadingItems,
    itemsError,
    openPackageDetails,
    changeDetailsOpen,
  };
}
