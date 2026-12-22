# Graph Report - fixer-backend-a6  (2026-12-22)

## Corpus Check
- 386 files · ~227,310 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 14 file(s) not represented in the graph (top: (none) 7, .example 3, .conf 1)

## Summary
- 3753 nodes · 10467 edges · 245 communities (103 shown, 142 thin omitted)
- Extraction: 95% EXTRACTED · 5% INFERRED · 0% AMBIGUOUS · INFERRED: 521 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `ef42b79b`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- AdminController
- AuthController
- bookings.service.ts
- @nestjs/mongoose
- people.module.ts
- spare-parts.service.ts
- ShopPartHelpController
- package.json
- AppliancesController
- serviceable-pincode.schema.ts
- shop.spec.ts
- appliance.dto.ts
- BookingsService
- settlement.ts
- technician-schedule.ts
- main.ts
- leads.service.ts
- technician-jobs.controller.ts
- technician-engine.ts
- TechnicianPartRequestsService
- TechnicianPlatformAdminController
- class-validator
- @nestjs/swagger
- admin.controller.ts
- visits.service.ts
- CustomerAppliancesService
- CurrentTechnician
- dependencies
- UsersService
- elasticsearch
- TechnicianOnboardingController
- bill-email.service.ts
- PartOrdersService
- .buildQuote
- JobCompletionService
- upload-to-cloudinary.ts
- GstBreakdownDto
- TechnicianAuthService
- CasePromiseController
- build-shop-api-docx.py
- scripts
- Param
- performance-summary.service.ts
- elasticsearch
- compilerOptions
- AuthService
- AdminOffersController
- upload-to-cloudinary.ts
- seed-appliances.ts
- fixxer-release.sh
- verify-images.ts
- CartController
- checkout.service.ts
- .update
- technician-jobs.controller.ts
- Query
- PerformanceSummaryController
- ServicesService
- scripts/seed-appliances.js
- seed-5000-parts.js
- customer-booking.helpers.ts
- create-part-order.dto.ts
- wishlist.dto.ts
- JobSheetService
- steps
- erp.service.ts
- shop.module.ts
- scrape-product-images.ts
- WishlistController
- OpsQueueService
- NotificationsController
- ServiceablePincode
- dotenv
- seed-spare-parts-v2.js
- gst.service.ts
- booking.schema.ts
- TechnicianEngineService
- seed-spare-parts.js
- Prop
- Prop
- settlements.controller.ts
- PartOrdersController
- app.controller.ts
- OnboardingAnalyticsService
- seed.js
- ref_mongodb
- TechnicianDashboardController
- CartService
- auth.controller.ts
- seed-performance-test-data.ts
- UsersService
- .update
- SettlementsController
- VisitsController
- TechnicianSparePartsController
- TechnicianPartRequestOperationDto
- job-sheet-defaults.ts
- inclusive-invoice.ts
- JobCompletionService
- UpdateOrderBillDto
- home-data.integration.spec.ts
- jest
- booking-change-history.ts
- AppliancesService
- SparePartsController
- fix-spare-part-unit-prices.js
- SparePartsService
- eslint.config.mjs
- TechnicianPartRequestsController
- TechnicianProfileController
- part-order.schema.ts
- settlements.service.ts
- OffersService
- nest-cli.json
- seed-services.js
- seed-appliances.js
- EarningsService
- case-promise.schema.ts
- branch-scope.guard.ts
- InstallationController
- fixxer-autodeploy.sh
- AddCartItemDto
- backup-mongo.sh
- deploy.sh
- install-autodeploy.sh
- seed-fresh.sh
- setup-ec2.sh
- quality-checks.sh
- assertValidCalendarDate
- CustomerServiceHistoryService
- seed-settlement-test-data.ts
- TechnicianVerificationService
- TechniciansController
- SearchService
- FeedbackService
- BookingsController
- OffersController
- .bulkUpload
- EmailPreviewController
- ops.module.ts
- search.module.ts
- FeedbackFollowUpQueryDto
- part-orders.service.ts
- .updateStatus
- image-urls.ts
- seed-admin.js
- overrides
- seed-allowed-pincodes.ts
- SubmitFeedbackDto
- bookings.controller.ts
- notifications.service.ts
- UpdateFeedbackFollowUpDto
- ErpController
- SettlementStatus
- OnboardingProgressHelper
- CreateSparePartDto
- settlement.schema.ts
- OtpService
- TokenService
- @nestjs/schedule
- ref_fs
- FeedbackController
- Module

## God Nodes (most connected - your core abstractions)
1. `@nestjs/common` - 174 edges
2. `mongoose` - 156 edges
3. `@nestjs/mongoose` - 152 edges
4. `BookingsService` - 90 edges
5. `BookingDocument` - 62 edges
6. `CurrentTechnician` - 62 edges
7. `Roles()` - 61 edges
8. `Booking` - 60 edges
9. `AdminController` - 58 edges
10. `@nestjs/swagger` - 56 edges

## Surprising Connections (you probably didn't know these)
- `computeInvoiceTotals()` --calls--> `breakdownInvoice()`  [EXTRACTED]
  src/part-orders/part-orders.service.ts → src/gst/gst.engine.ts
- `CashHandoverController` --references--> `Roles()`  [EXTRACTED]
  src/money/cash-handover.controller.ts → src/auth/decorators/roles.decorator.ts
- `resolveIstDay()` --calls--> `serviceDayKey()`  [EXTRACTED]
  src/money/cash-handover.service.ts → src/technician-engine/technician-schedule.ts
- `AdminController` --references--> `Roles()`  [EXTRACTED]
  src/admin/admin.controller.ts → src/auth/decorators/roles.decorator.ts
- `TechnicianPlatformAdminController` --references--> `Roles()`  [EXTRACTED]
  src/technician-platform/admin/technician-platform-admin.controller.ts → src/auth/decorators/roles.decorator.ts

## Import Cycles
- None detected.

## Communities (245 total, 142 thin omitted)

### Community 0 - "AdminController"
Cohesion: 0.12
Nodes (3): AdminController, parseServiceDay(), toSlot()

### Community 3 - "bookings.service.ts"
Cohesion: 0.08
Nodes (29): mongodb-memory-server, @nestjs/testing, AssignSlotInput, formatSequentialInvoiceNumber(), INVOICE_TEMPLATE_VERSION, invoiceFyCode(), SLOT_END_MINUTES, BookingDocument (+21 more)

### Community 4 - "@nestjs/mongoose"
Cohesion: 0.05
Nodes (44): @nestjs/mongoose, AdminModule, AppModule, AuthModule, BookingsModule, BookingSchema, CasePromiseModule, CustomerAppliancesModule (+36 more)

### Community 5 - "people.module.ts"
Cohesion: 0.09
Nodes (25): istDayRange(), PeopleService, ShadowPayRunEarnings, ShadowPayRunRow, Availability, AvailabilityDocument, AvailabilitySchema, AvailabilityWindow (+17 more)

### Community 6 - "spare-parts.service.ts"
Cohesion: 0.07
Nodes (32): mongoose, ApplianceSchema, PartOrderSchema, BRANDS, buildAppliances(), buildParts(), CATEGORIES, seed() (+24 more)

### Community 7 - "ShopPartHelpController"
Cohesion: 0.05
Nodes (5): CreateShopPartHelpDto, ShopPartHelpContactDto, QuoteShopPartHelpDto, ShopPartHelpController, ShopPartHelpService

### Community 8 - "package.json"
Cohesion: 0.05
Nodes (57): author, description, devDependencies, eslint@^9.18.0, eslint-config-prettier@^10.0.1, @eslint/eslintrc@^3.2.0, jest@^30.0.0, mongodb-memory-server@^11.2.0 (+49 more)

### Community 11 - "shop.spec.ts"
Cohesion: 0.14
Nodes (22): cartLineId(), InstallationOption, InstallationService, ShopCart, ShopCartCoupon, ShopCartCouponSchema, ShopCartItem, ShopCartItemSchema (+14 more)

### Community 12 - "appliance.dto.ts"
Cohesion: 0.24
Nodes (14): ApplianceResponseDto, CatalogApplianceQueryDto, CreateApplianceDto, DESCRIPTION_SECTION_TYPES, DescriptionSectionDto, DescriptionSectionTypeDto, DimensionDto, FilterApplianceDto (+6 more)

### Community 13 - "BookingsService"
Cohesion: 0.08
Nodes (11): BookingAuditContext, BookingsService, getServiceNow(), resolveFrozenEstimatedAmount(), describeSlotClash(), formatServiceTime(), SlotCheck, slotCheckHasClash() (+3 more)

### Community 14 - "settlement.ts"
Cohesion: 0.12
Nodes (27): adapt(), rootParentId(), usagesForBooking(), idStr(), isOidHex(), isPaidBooking(), isWarrantyClaim(), originalCoveredAt() (+19 more)

### Community 15 - "technician-schedule.ts"
Cohesion: 0.08
Nodes (32): BookingSlotShiftScheduler, formatIstHm(), assertNotInPast(), assertValidSlot(), cascade(), freeSlots(), holdingWindowsSorted(), holdsSlot() (+24 more)

### Community 16 - "main.ts"
Cohesion: 0.23
Nodes (7): passport-jwt@^4.0.1, passport-jwt, JwtStrategy, assertFixxerCodeConfigured(), jwtSecret(), setupSwagger(), bootstrap()

### Community 17 - "leads.service.ts"
Cohesion: 0.06
Nodes (16): CreateLeadDto, LeadsController, LeadsModule, LeadsService, Lead, LeadDocument, LeadSchema, LeadStatus (+8 more)

### Community 18 - "technician-jobs.controller.ts"
Cohesion: 0.26
Nodes (6): @nestjs/common, PaymentMethodDto, CurrentUser, RequireActiveTechnician(), REQUIRE_ACTIVE_KEY, TechnicianGuard

### Community 19 - "technician-engine.ts"
Cohesion: 0.11
Nodes (34): activeJobQuery(), assertAssignableTechnician(), assertAssignmentAccepted(), assertAvailabilityStatus(), assertBookingAssignable(), assertBookingStatusTransition(), assertCanAcceptAssignment(), assertCanClaimJob() (+26 more)

### Community 22 - "class-validator"
Cohesion: 0.10
Nodes (7): class-transformer@^0.5.1, class-validator@^0.15.1, class-transformer, class-validator, UpdateOpsSettingsDto, ShopPartHelpQueryDto, SHOP_PART_HELP_STATUSES

### Community 23 - "@nestjs/swagger"
Cohesion: 0.24
Nodes (8): @nestjs/passport, @nestjs/swagger, Roles(), ROLES_KEY, RolesGuard, JWT_AUTH, AuthenticatedBranchRequest, CreateOfferDto

### Community 24 - "admin.controller.ts"
Cohesion: 0.13
Nodes (26): ActiveBodyDto, ArrivalDto, AssignTechnicianDto, AvailabilityDto, BookingIdDto, BookingSlotDto, BookingStatusDto, FixxerCodeDto (+18 more)

### Community 25 - "visits.service.ts"
Cohesion: 0.07
Nodes (23): partsFromVisits(), Booking, PART_INVENTORY_TRANSACTION_TYPES, PartInventoryTransaction, PartInventoryTransactionDocument, PartInventoryTransactionSchema, PartInventoryTransactionType, SparePartUsage (+15 more)

### Community 26 - "CustomerAppliancesService"
Cohesion: 0.12
Nodes (3): AdminApplianceMappingsController, CustomerAppliancesController, CustomerAppliancesService

### Community 28 - "dependencies"
Cohesion: 0.06
Nodes (35): dependencies, axios@^1.16.1, @azure/communication-email@^1.1.0, bcrypt@^6.0.0, cloudinary@^2.10.0, csv-parser@^3.2.0, @elastic/elasticsearch@^9.3.4, google-auth-library@^11.1.0 (+27 more)

### Community 29 - "UsersService"
Cohesion: 0.09
Nodes (9): bcrypt, @nestjs/jwt, EmailOtpService, EmailOtpSession, EmailOtpSessionDocument, EmailOtpSessionSchema, AuthTokens, OtpSession (+1 more)

### Community 30 - "elasticsearch"
Cohesion: 0.07
Nodes (32): container_name, environment, healthcheck, image, logging, ports, profiles, restart (+24 more)

### Community 32 - "bill-email.service.ts"
Cohesion: 0.07
Nodes (35): RFC-2047, AzureEmailService, buildMimeMessage(), EmailAttachment, EmailMessage, EmailService, encodeAddress(), encodeHeader() (+27 more)

### Community 33 - "PartOrdersService"
Cohesion: 0.10
Nodes (4): isShopOrderCancellable(), PartOrdersService, PartOrder, PartOrderDocument

### Community 34 - ".buildQuote"
Cohesion: 0.08
Nodes (5): CheckoutController, CheckoutService, CheckoutQuoteDto, CreateCheckoutDto, InstallationOptionsQueryDto

### Community 36 - "upload-to-cloudinary.ts"
Cohesion: 0.16
Nodes (27): getArg(), getArgNumber(), parseArgs(), ENV_PATH, IMAGES_ROOT, MANIFEST_JSON, PIPELINE_ROOT, STOCK_UPLOAD_JSON (+19 more)

### Community 37 - "GstBreakdownDto"
Cohesion: 0.12
Nodes (4): GstController, GstBreakdownDto, GstExtractDto, GstLineDto

### Community 40 - "build-shop-api-docx.py"
Cohesion: 0.16
Nodes (18): add_bottom_border(), add_code_block(), add_footer(), add_html_table(), add_method_heading(), add_rich_paragraph(), walk(), configure_styles() (+10 more)

### Community 41 - "scripts"
Cohesion: 0.06
Nodes (31): scripts, ac:merge, ac:pipeline, ac:scrape, ac:seed, ac:upload, ac:verify, build (+23 more)

### Community 43 - "performance-summary.service.ts"
Cohesion: 0.07
Nodes (26): CustomerApplianceDocument, FeedbackModule, FEEDBACK_ELIGIBLE_STATUSES, FeedbackFollowUp, FeedbackFollowUpDocument, FeedbackFollowUpSchema, Feedback, FeedbackDocument (+18 more)

### Community 44 - "elasticsearch"
Cohesion: 0.09
Nodes (25): container_name, driver, environment, healthcheck, image, ports, volumes, interval (+17 more)

### Community 45 - "compilerOptions"
Cohesion: 0.08
Nodes (24): exclude, extends, compilerOptions, allowSyntheticDefaultImports, baseUrl, declaration, emitDecoratorMetadata, esModuleInterop (+16 more)

### Community 48 - "upload-to-cloudinary.ts"
Cohesion: 0.14
Nodes (18): SEED_JSON, buildSkuIndex(), loadSeedProducts(), AcStockType, AcStockUploadFile, AcStockUploadItem, CloudinaryManifest, CloudinarySkuManifest (+10 more)

### Community 49 - "seed-appliances.ts"
Cohesion: 0.06
Nodes (41): Appliance, DESCRIPTION_SECTION_TYPES, DescriptionFeature, DescriptionSection, DescriptionSectionType, DimensionSpec, Highlight, PerformanceSpecs (+33 more)

### Community 50 - "fixxer-release.sh"
Cohesion: 0.22
Nodes (21): build_release(), current_release(), data_services(), deploy_app(), die(), HEALTH, health_check(), list_app() (+13 more)

### Community 51 - "verify-images.ts"
Cohesion: 0.12
Nodes (21): fileSha256(), ImageDimensions, ImageValidationOptions, ImageValidationResult, readDimensionsFromBuffer(), readImageDimensions(), validateImageFile(), buildVerifyReport() (+13 more)

### Community 53 - "checkout.service.ts"
Cohesion: 0.17
Nodes (6): ShopWishlist, ShopWishlistDocument, ShopWishlistItem, ShopWishlistItemSchema, ShopWishlistSchema, WishlistService

### Community 54 - ".update"
Cohesion: 0.07
Nodes (3): RejectApplicationDto, build(), TechniciansService

### Community 55 - "technician-jobs.controller.ts"
Cohesion: 0.15
Nodes (8): paymentWebhookSecret(), webhookSecretMatches(), JobCompletionBodyDto, MapSerialDto, OnboardingCallDto, OnboardingEventDto, ReturnInventoryPartDto, UploadVerificationDocumentDto

### Community 56 - "Query"
Cohesion: 0.15
Nodes (4): branchFilter(), BranchScopedRequest, ErpController, actorIdOf()

### Community 57 - "PerformanceSummaryController"
Cohesion: 0.08
Nodes (7): PerformanceSummaryController, PerformanceSummaryQueryDto, businessDateFromInstant(), isDuplicateKeyError(), parseBusinessDate(), previousBusinessDate(), windowForBusinessDate()

### Community 59 - "scripts/seed-appliances.js"
Cohesion: 0.20
Nodes (15): buildDescription(), envPath, fs, buildHighlights(), buildProduct(), calcPrice(), main(), parseTon() (+7 more)

### Community 60 - "seed-5000-parts.js"
Cohesion: 0.14
Nodes (19): APPLIANCE_TYPES, BRANDS, COMMON_PART_CATEGORIES, generateDescription(), generateName(), generatePartNumber(), generatePrice(), generateSKU() (+11 more)

### Community 61 - "customer-booking.helpers.ts"
Cohesion: 0.12
Nodes (21): sealCode(), AWAITING_ASSIGNMENT, buildCustomerPricingSummary(), CUSTOMER_STATUS_STEPS, CustomerPricingSummary, CustomerStatusTone, CustomerStatusView, getCustomerStatusView() (+13 more)

### Community 62 - "create-part-order.dto.ts"
Cohesion: 0.14
Nodes (4): ApplianceOrderItemDto, ContactDataDto, CreatePartOrderDto, OrderItemDto

### Community 63 - "wishlist.dto.ts"
Cohesion: 0.16
Nodes (5): AddWishlistItemDto, SoftWishlistSnapshotDto, SyncWishlistDto, WishlistItemIdParams, WishlistItemRefDto

### Community 65 - "steps"
Cohesion: 0.09
Nodes (22): name, runs-on, steps, timeout-minutes, concurrency, cancel-in-progress, group, jobs (+14 more)

### Community 66 - "erp.service.ts"
Cohesion: 0.12
Nodes (18): CasePromiseSchema, ErpService, istDayRange(), Earning, EarningDocument, EarningSchema, SettlementItem, SettlementItemClaimStatus (+10 more)

### Community 67 - "shop.module.ts"
Cohesion: 0.11
Nodes (9): AppliancesModule, SHOP_SETTINGS_KEY, ShopSettings, ShopSettingsDocument, ShopSettingsSchema, ShopController, ShopMaintenanceGuard, ShopService (+1 more)

### Community 68 - "scrape-product-images.ts"
Cohesion: 0.20
Nodes (18): downloadImage(), extFromUrl(), IMAGE_EXT, isImageFile(), listImageFiles(), normalizeImageUrl(), sleep(), skuImageDir() (+10 more)

### Community 70 - "OpsQueueService"
Cohesion: 0.06
Nodes (6): UpdateOpsPendingWorkDto, OpsController, OpsQueueScheduler, formatAge(), OpsQueueService, OpsThresholds

### Community 72 - "ServiceablePincode"
Cohesion: 0.10
Nodes (3): CreateServiceablePincodeDto, UpdateServiceablePincodeDto, ServiceablePincode

### Community 73 - "dotenv"
Cohesion: 0.17
Nodes (4): dotenv@^17.4.2, serviceablePincodes, dotenv, NON_OCCUPYING

### Community 74 - "seed-spare-parts-v2.js"
Cohesion: 0.12
Nodes (17): ApplianceType, applianceTypes, ApplianceTypeSchema, Brand, brands, BrandSchema, CategoryTree, CategoryTreeSchema (+9 more)

### Community 75 - "gst.service.ts"
Cohesion: 0.26
Nodes (15): applyExclusiveTax(), breakdownInvoice(), breakdownLine(), extractInclusiveTax(), roundMoney(), splitTaxComponents(), FIXXER_AC_SERVICE_SAC, FIXXER_SERVICE_GST_PERCENT (+7 more)

### Community 76 - "booking.schema.ts"
Cohesion: 0.10
Nodes (17): AdditionalChargeSchema, AddressDataSchema, BOOKING_CHANGE_ACTOR_ROLES, BookingChangeHistoryEntrySchema, GpsLocationSchema, InvoiceDataSchema, InvoiceLineSnapshotSchema, JobCompletionDataSchema (+9 more)

### Community 77 - "TechnicianEngineService"
Cohesion: 0.07
Nodes (11): TechnicianEngineService, toHttp(), categoriesForServiceSlug(), SERVICE_SLUG_TO_CATEGORIES, technicianOffersCategories(), buildJobsService(), buildProfile(), buildService() (+3 more)

### Community 78 - "seed-spare-parts.js"
Cohesion: 0.12
Nodes (15): ApplianceType, applianceTypes, ApplianceTypeSchema, Brand, BrandSchema, brandsData, CategoryTree, CategoryTreeSchema (+7 more)

### Community 79 - "Prop"
Cohesion: 0.10
Nodes (12): CashHandoverService, resolveIstDay(), MoneyService, CASH_HANDOVER_STATUSES, CashHandover, CashHandoverDocument, CashHandoverSchema, CashHandoverStatus (+4 more)

### Community 80 - "Prop"
Cohesion: 0.26
Nodes (12): AdditionalCharge, AddressData, BookingChangeHistoryEntry, GpsLocation, InvoiceData, InvoiceLineSnapshot, JobCompletionData, JobDetails (+4 more)

### Community 81 - "settlements.controller.ts"
Cohesion: 0.17
Nodes (10): SettlementReconciliationStatus, DISPUTED, MATCHED, PENDING, AddSettlementAdjustmentDto, MarkSettlementPayableDto, PrepareSettlementsDto, ReconcileSettlementDto (+2 more)

### Community 85 - "seed.js"
Cohesion: 0.17
Nodes (14): exceljs@^4.4.0, exceljs, cleanAndTransformRow(), COLUMN_MAP, defaultFilePath, excelCellValue(), ExcelJS, fs (+6 more)

### Community 86 - "ref_mongodb"
Cohesion: 0.12
Nodes (11): client, main(), { MongoClient }, windowForBusinessDate(), client, main(), { MongoClient }, windowForBusinessDate() (+3 more)

### Community 88 - "CartService"
Cohesion: 0.19
Nodes (3): CartService, ShopCartDocument, ShopProductType

### Community 89 - "auth.controller.ts"
Cohesion: 0.28
Nodes (8): AuthTokenResponseDto, GoogleLoginDto, LoginDto, QuickLoginDto, RegisterDto, SendEmailOtpDto, VerifyEmailOtpDto, QuickLoginRateLimitGuard

### Community 90 - "seed-performance-test-data.ts"
Cohesion: 0.14
Nodes (17): BookingDoc, EarningDoc, EXPECTED_REPORT, ExpectedMetrics, FeedbackDoc, generateDayData(), main(), randEl() (+9 more)

### Community 91 - "UsersService"
Cohesion: 0.11
Nodes (5): AdminService, makeService(), UserDocument, isDuplicateKey(), UsersService

### Community 96 - "TechnicianPartRequestOperationDto"
Cohesion: 0.26
Nodes (9): CashReceiptDto, AdminCreatePartRequestDto, CreateTechnicianPartRequestDto, TechnicianPartRequestHandoverDto, TechnicianPartRequestListQueryDto, TechnicianPartRequestOperationDto, TechnicianPartRequestReasonDto, TechnicianPartRequestReturnDto (+1 more)

### Community 97 - "job-sheet-defaults.ts"
Cohesion: 0.33
Nodes (8): addMonths(), blank(), buildJobSheetDefaults(), formatDate(), isGeneratedWarrantyDesc(), JobSheetPart, partLabel(), VISIT_CATEGORY

### Community 98 - "inclusive-invoice.ts"
Cohesion: 0.19
Nodes (11): allocateGrossDiscount(), findStateInAddressText(), FIXXER_SUPPLIER_STATE, GstCaller, inclusiveInvoiceBreakdown(), InclusiveInvoiceLineInput, INDIAN_STATES, InvoiceClassificationType (+3 more)

### Community 100 - "UpdateOrderBillDto"
Cohesion: 0.24
Nodes (3): BillLineItemDto, InvoiceSoldByDto, UpdateOrderBillDto

### Community 101 - "home-data.integration.spec.ts"
Cohesion: 0.18
Nodes (10): OffersModule, OfferInput, Offer, OFFER_AUDIENCES, OFFER_THEMES, OfferAudience, OfferDocument, OfferSchema (+2 more)

### Community 102 - "jest"
Cohesion: 0.22
Nodes (9): jest, collectCoverageFrom, coverageDirectory, moduleFileExtensions, rootDir, testEnvironment, testRegex, transform (+1 more)

### Community 103 - "booking-change-history.ts"
Cohesion: 0.21
Nodes (8): BOOKING_AUDIT_FIELDS, BookingAuditActorRole, BookingAuditField, BookingChangeEventInput, buildChangeEvent(), normalizeAuditValue(), omitTechnicianForbiddenBookingFields(), TECHNICIAN_OMIT_BOOKING_FIELDS

### Community 104 - "AppliancesService"
Cohesion: 0.13
Nodes (7): APPLIANCE_CATEGORIES, APPLIANCE_TYPE_ALIASES, ApplianceCategory, assertApplianceCategory(), resolveApplianceCategory(), AppliancesService, ApplianceDocument

### Community 106 - "fix-spare-part-unit-prices.js"
Cohesion: 0.27
Nodes (8): BRAND_LABEL, brandLabel(), CATEGORY_PART_NAMES, mongoose, pick(), run(), UNIT_PRICE_RUPEES, unitPaise()

### Community 108 - "eslint.config.mjs"
Cohesion: 0.22
Nodes (8): @eslint/js@^9.18.0, eslint-plugin-prettier@^5.2.2, globals@^17.0.0, typescript-eslint@^8.20.0, @eslint/js, eslint-plugin-prettier, globals, typescript-eslint

### Community 112 - "part-order.schema.ts"
Cohesion: 0.26
Nodes (10): ApplianceOrderItem, ApplianceOrderItemSchema, BillLineItem, BillLineItemSchema, InvoiceSoldBy, InvoiceSoldBySchema, OrderInvoiceData, OrderInvoiceDataSchema (+2 more)

### Community 113 - "settlements.service.ts"
Cohesion: 0.18
Nodes (8): SettlementScheduler, AuthenticatedAdmin, businessDate(), isDuplicateKeyError(), parseBusinessDate(), previousBusinessDate(), TERMINAL_SETTLEMENT_STATUSES, windowForBusinessDate()

### Community 115 - "nest-cli.json"
Cohesion: 0.29
Nodes (6): collection, compilerOptions, deleteOutDir, plugins, $schema, sourceRoot

### Community 117 - "seed-services.js"
Cohesion: 0.29
Nodes (5): mongoose, Service, SERVICES_DATA, ServiceSchema, SubCategorySchema

### Community 118 - "seed-appliances.js"
Cohesion: 0.33
Nodes (4): Appliance, applianceSchema, godrejACs, mongoose

### Community 121 - "case-promise.schema.ts"
Cohesion: 0.23
Nodes (12): DescriptionFeatureDto, HighlightDto, TechnicalSpecDto, CasePromiseQueryDto, CreateCasePromiseDto, UpdateCasePromiseDto, CASE_PROMISE_STATUSES, CASE_PROMISE_TYPES (+4 more)

### Community 122 - "branch-scope.guard.ts"
Cohesion: 0.24
Nodes (3): @nestjs/core, BRANCH_SCOPE_KEY, BranchScopeGuard

### Community 127 - "AddCartItemDto"
Cohesion: 0.27
Nodes (3): AddCartItemDto, ApplyCouponDto, UpdateCartItemDto

### Community 139 - "quality-checks.sh"
Cohesion: 0.53
Nodes (8): changed(), check_commits(), check_format(), check_secrets(), check_tests_hint(), fail(), quality-checks.sh script, warn()

### Community 143 - "seed-settlement-test-data.ts"
Cohesion: 0.36
Nodes (9): EarningDoc, main(), parseBusinessDate(), randEl(), randInt(), runCleanup(), runSeed(), TechDoc (+1 more)

### Community 170 - "ops.module.ts"
Cohesion: 0.16
Nodes (10): NEXT_ACTION, OpsOverdueRow, OpsPendingReason, REASON_PRIORITY, OpsSettingsService, DEFAULT_OPS_THRESHOLDS, OPS_SETTINGS_KEY, OpsSettings (+2 more)

### Community 171 - "search.module.ts"
Cohesion: 0.33
Nodes (4): @nestjs/elasticsearch@^11.1.0, @nestjs/elasticsearch, SearchModule, PARTS_INDEX

### Community 173 - "part-orders.service.ts"
Cohesion: 0.26
Nodes (8): plainText(), sanitizeContact(), GstSupplyType, computeInvoiceTotals(), CreatePartOrderOptions, CUSTOMER_CANCELLABLE, isShopInvoicePosted(), USER_PUBLIC_POPULATE

### Community 181 - "image-urls.ts"
Cohesion: 0.60
Nodes (5): filterAndRankImageUrls(), imageContentKey(), isProductImageUrl(), isRejectedImageUrl(), upscaleMarketplaceImageUrl()

### Community 182 - "seed-admin.js"
Cohesion: 0.40
Nodes (3): bcrypt, mongoose, UserSchema

### Community 184 - "overrides"
Cohesion: 0.50
Nodes (4): overrides, mongodb, multer, proxy-addr

### Community 200 - "bookings.controller.ts"
Cohesion: 0.43
Nodes (3): BookingAddressDto, BookingProductDetailsDto, CreateBookingDto

### Community 201 - "notifications.service.ts"
Cohesion: 0.28
Nodes (3): Notification, NotificationDocument, NotificationSchema

### Community 203 - "ErpController"
Cohesion: 0.16
Nodes (3): CashHandoverController, PeopleController, JobPaymentAdminController

### Community 233 - "SettlementStatus"
Cohesion: 0.20
Nodes (10): SettlementStatus, APPROVED, CANCELLED, PAID, PAYABLE, PREPARATION_FAILED, PREPARED, PREPARING (+2 more)

### Community 236 - "settlement.schema.ts"
Cohesion: 0.21
Nodes (10): Settlement, SettlementAdjustment, SettlementAdjustmentSchema, SettlementAuditEntry, SettlementAuditEntrySchema, SettlementPaymentStatus, FAILED, NOT_INITIATED (+2 more)

### Community 239 - "@nestjs/schedule"
Cohesion: 0.38
Nodes (3): @nestjs/schedule@^6.1.3, @nestjs/schedule, PerformanceSummaryScheduler

### Community 240 - "ref_fs"
Cohesion: 0.38
Nodes (5): main(), MappingEntry, parseArgs(), PlanRow, validateEntry()

### Community 242 - "Module"
Cohesion: 0.40
Nodes (3): ErpModule, MoneyModule, PeopleModule

## Knowledge Gaps
- **34 isolated node(s):** `CLAIMED`, `FINALIZED`, `RELEASED`, `FAILED`, `NOT_INITIATED` (+29 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 1137 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **142 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `@nestjs/common` connect `technician-jobs.controller.ts` to `bookings.service.ts`, `@nestjs/mongoose`, `people.module.ts`, `spare-parts.service.ts`, `package.json`, `shop.spec.ts`, `appliance.dto.ts`, `assertValidCalendarDate`, `technician-schedule.ts`, `main.ts`, `leads.service.ts`, `technician-engine.ts`, `@nestjs/swagger`, `admin.controller.ts`, `visits.service.ts`, `dependencies`, `UsersService`, `bill-email.service.ts`, `GstBreakdownDto`, `ops.module.ts`, `performance-summary.service.ts`, `search.module.ts`, `part-orders.service.ts`, `technician-jobs.controller.ts`, `erp.service.ts`, `shop.module.ts`, `OpsQueueService`, `bookings.controller.ts`, `notifications.service.ts`, `gst.service.ts`, `booking.schema.ts`, `TechnicianEngineService`, `Prop`, `settlements.controller.ts`, `app.controller.ts`, `auth.controller.ts`, `UsersService`, `home-data.integration.spec.ts`, `@nestjs/schedule`, `settlements.service.ts`, `case-promise.schema.ts`, `branch-scope.guard.ts`?**
  _High betweenness centrality (0.141) - this node is a cross-community bridge._
- **What connects `CLAIMED`, `FINALIZED`, `RELEASED` to the rest of the system?**
  _34 weakly-connected nodes found - possible missing edges._
- **Should `AdminController` be split into smaller, more focused modules?**
  _Cohesion score 0.12091038406827881 - nodes in this community are weakly interconnected._
- **Why does `mongoose` connect `spare-parts.service.ts` to `bookings.service.ts`, `@nestjs/mongoose`, `people.module.ts`, `package.json`, `serviceable-pincode.schema.ts`, `shop.spec.ts`, `appliance.dto.ts`, `settlement.ts`, `technician-schedule.ts`, `leads.service.ts`, `visits.service.ts`, `dependencies`, `UsersService`, `bill-email.service.ts`, `ops.module.ts`, `performance-summary.service.ts`, `part-orders.service.ts`, `seed-appliances.ts`, `checkout.service.ts`, `seed-admin.js`, `.update`, `seed-allowed-pincodes.ts`, `seed-5000-parts.js`, `erp.service.ts`, `shop.module.ts`, `dotenv`, `seed-spare-parts-v2.js`, `notifications.service.ts`, `booking.schema.ts`, `TechnicianEngineService`, `seed-spare-parts.js`, `Prop`, `seed.js`, `UsersService`, `home-data.integration.spec.ts`, `booking-change-history.ts`, `fix-spare-part-unit-prices.js`, `settlement.schema.ts`, `part-order.schema.ts`, `settlements.service.ts`, `seed-services.js`, `seed-appliances.js`, `case-promise.schema.ts`, `branch-scope.guard.ts`?**
  _High betweenness centrality (0.135) - this node is a cross-community bridge._
- **Should `bookings.service.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.08401430030643514 - nodes in this community are weakly interconnected._
- **Why does `@nestjs/mongoose` connect `@nestjs/mongoose` to `bookings.service.ts`, `people.module.ts`, `spare-parts.service.ts`, `package.json`, `serviceable-pincode.schema.ts`, `shop.spec.ts`, `appliance.dto.ts`, `technician-schedule.ts`, `leads.service.ts`, `technician-jobs.controller.ts`, `visits.service.ts`, `dependencies`, `UsersService`, `bill-email.service.ts`, `ops.module.ts`, `performance-summary.service.ts`, `part-orders.service.ts`, `seed-appliances.ts`, `checkout.service.ts`, `erp.service.ts`, `shop.module.ts`, `notifications.service.ts`, `booking.schema.ts`, `Prop`, `UsersService`, `home-data.integration.spec.ts`, `settlement.schema.ts`, `part-order.schema.ts`, `settlements.service.ts`, `case-promise.schema.ts`?**
  _High betweenness centrality (0.065) - this node is a cross-community bridge._
- **Should `@nestjs/mongoose` be split into smaller, more focused modules?**
  _Cohesion score 0.04667662434652726 - nodes in this community are weakly interconnected._