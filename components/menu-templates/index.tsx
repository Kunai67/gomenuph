import React, { ComponentType } from "react";
import {
  MenuItem,
  Category,
  CafeSettings,
  MenuPage,
  TemplateAsset,
} from "../../app/lib/types";
import Template1 from "./Template1";
import Template2 from "./Template2";
import Template3 from "./Template3";
import Template4 from "./Template4";
import Template5 from "./Template5";
import Template6 from "./Template6";

export interface MenuTemplateProps {
  items: MenuItem[];
  categories: Category[];
  settings: CafeSettings;
  pages?: MenuPage[];
  activePage?: string | null;
  onPageChange?: (pageId: string) => void;
  onItemClick?: (item: MenuItem) => void;
  selectedItem?: MenuItem | null;
  onCloseModal?: () => void;
  ItemDetailModal?: React.ComponentType<{
    item: MenuItem;
    currency: string;
    onClose: () => void;
  }>;
  pageTemplateAssets?: TemplateAsset[];
}

export type MenuTemplateComponent = ComponentType<MenuTemplateProps>;

export const menuTemplates: Record<string, MenuTemplateComponent> = {
  template1: Template1,
  template2: Template2,
  template3: Template3,
  template4: Template4,
  template5: Template5,
  template6: Template6,
};

export function getMenuTemplate(
  templateFormat?: string,
): MenuTemplateComponent | null {
  if (!templateFormat) return null;
  return menuTemplates[templateFormat] || null;
}
