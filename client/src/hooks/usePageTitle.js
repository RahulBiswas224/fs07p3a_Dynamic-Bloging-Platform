// client/src/hooks/usePageTitle.js
import { useEffect } from 'react';

const usePageTitle = (title) => {
  useEffect(() => {
    document.title = title ? `${title} | DynamicBlogs` : 'DynamicBlogs - Write, Read, Connect';
  }, [title]);
};

export default usePageTitle;