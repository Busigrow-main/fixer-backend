# Graph Report - fixer-backend  (2026-12-18)

## Corpus Check
- 371 files · ~218,118 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 13 file(s) not represented in the graph (top: (none) 6, .example 3, .conf 1)

## Summary
- 3636 nodes · 9974 edges · 193 communities (106 shown, 87 thin omitted)
- Extraction: 95% EXTRACTED · 5% INFERRED · 0% AMBIGUOUS · INFERRED: 504 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `f8201fdb`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- AdminController
- AuthController
- bookings.service.ts
- TechnicianDocument
- OpsController
- spare-parts.service.ts
- ShopPartHelpController
- package.json
- AppliancesController
- booking.schema.ts
- TechniciansService
- appliance.dto.ts
- BookingsService
- FeedbackController
- technician-schedule.ts
- UsersService
- leads.service.ts
- SettlementsService
- technician-engine.ts
- TechnicianPartRequestsService
- TechnicianPlatformAdminController
- class-validator
- @nestjs/swagger
- admin.controller.ts
- performance-summary.service.spec.ts
- CustomerAppliancesService
- CurrentTechnician
- dependencies
- appliance.schema.ts
- elasticsearch
- TechnicianOnboardingController
- email.service.ts
- PartOrdersService
- CreateCheckoutDto
- JobCompletionService
- booking.schema.ts
- GstService
- TechnicianAuthService
- ErpController
- build-shop-api-docx.py
- scripts
- app.module.ts
- elasticsearch
- compilerOptions
- AuthService
- checkout.service.ts
- upload-to-cloudinary.ts
- seed-appliances.ts
- fixxer-release.sh
- verify-images.ts
- CartController
- checkout.service.ts
- SparePartsController
- technician-jobs.controller.ts
- cart.schema.ts
- PerformanceSummaryController
- CasePromiseController
- scripts/seed-appliances.js
- seed-5000-parts.js
- customer-booking.helpers.ts
- create-part-order.dto.ts
- SparePartsService
- JobSheetService
- steps
- technician-onboarding.service.ts
- shop.module.ts
- scrape-product-images.ts
- WishlistController
- booking.schema.ts
- NotificationsController
- ServiceablePincode
- dotenv
- seed-spare-parts-v2.js
- gst.service.ts
- money.service.ts
- .update
- seed-spare-parts.js
- bill-email.service.ts
- paths.ts
- settlement.ts
- PartOrdersController
- app.controller.ts
- TechnicianEngineService
- seed.js
- ref_mongodb
- TechnicianDashboardController
- CartService
- auth.controller.ts
- seed-performance-test-data.ts
- admin.service.ts
- ServicesService
- AddCartItemDto
- VisitsController
- TechnicianSparePartsController
- case-promise.dto.ts
- job-sheet-defaults.ts
- fixxer-code.ts
- technician-platform.module.ts
- UpdateOrderBillDto
- OffersService
- jest
- VisitsService
- AppliancesService
- .update
- fix-spare-part-unit-prices.js
- feedback.service.spec.ts
- eslint.config.mjs
- auth.module.ts
- CheckoutController
- part-order.schema.ts
- TechnicianOnboardingService
- EmailService
- nest-cli.json
- seed-services.js
- seed-appliances.js
- EmailPreviewController
- ShopController
- seed-admin.js
- InstallationController
- fixxer-autodeploy.sh
- .create
- backup-mongo.sh
- deploy.sh
- install-autodeploy.sh
- seed-fresh.sh
- setup-ec2.sh
- UpdateOpsPendingWorkDto
- quality-checks.sh
- CustomerServiceHistoryService
- seed-settlement-test-data.ts
- SearchService
- TechnicianVerificationService
- ref_fs
- CreateServiceablePincodeDto
- wishlist.dto.ts
- seed-shop-appliances.ts
- create-part-order.dto.ts
- appliance-types.ts
- SubmitFeedbackDto
- FeedbackService
- .bulkUpload
- shop-part-help.service.spec.ts
- image-urls.ts
- UpdateFeedbackFollowUpDto
- overrides
- seed-allowed-pincodes.ts
- technician-onboarding.controller.ts
- FeedbackFollowUpQueryDto

## God Nodes (most connected - your core abstractions)
1. `@nestjs/common` - 166 edges
2. `mongoose` - 144 edges
3. `@nestjs/mongoose` - 144 edges
4. `BookingsService` - 89 edges
5. `CurrentTechnician` - 62 edges
6. `BookingDocument` - 60 edges
7. `Booking` - 58 edges
8. `AdminController` - 57 edges
9. `Roles()` - 57 edges
10. `@nestjs/swagger` - 54 edges

## Surprising Connections (you probably didn't know these)
- `presentCompletionBooking()` --calls--> `omitTechnicianForbiddenBookingFields()`  [EXTRACTED]
  src/technician-platform/job-completion/job-completion.service.ts → src/bookings/booking-change-history.ts
- `presentCompletionBooking()` --calls--> `stripFixxerCodeSecrets()`  [EXTRACTED]
  src/technician-platform/job-completion/job-completion.service.ts → src/bookings/fixxer-code.ts
- `JobPaymentAdminController` --references--> `Roles()`  [EXTRACTED]
  src/technician-platform/job-completion/job-payment-admin.controller.ts → src/auth/decorators/roles.decorator.ts
- `AdminController` --references--> `Roles()`  [EXTRACTED]
  src/admin/admin.controller.ts → src/auth/decorators/roles.decorator.ts
- `TechnicianPlatformAdminController` --references--> `Roles()`  [EXTRACTED]
  src/technician-platform/admin/technician-platform-admin.controller.ts → src/auth/decorators/roles.decorator.ts

## Import Cycles
- None detected.

## Communities (193 total, 87 thin omitted)

### Community 0 - "AdminController"
Cohesion: 0.14
Nodes (3): AdminController, parseServiceDay(), toSlot()

### Community 3 - "bookings.service.ts"
Cohesion: 0.08
Nodes (32): mongodb-memory-server, @nestjs/testing, BookingSlotShiftScheduler, AssignSlotInput, formatSequentialInvoiceNumber(), INVOICE_TEMPLATE_VERSION, invoiceFyCode(), SLOT_END_MINUTES (+24 more)

### Community 4 - "TechnicianDocument"
Cohesion: 0.10
Nodes (8): OnboardingAnalyticsService, OnboardingCall, OnboardingCallDocument, OnboardingCallSchema, OnboardingEvent, OnboardingEventDocument, OnboardingEventSchema, TechnicianDocument

### Community 6 - "spare-parts.service.ts"
Cohesion: 0.10
Nodes (21): BRANDS, buildAppliances(), buildParts(), CATEGORIES, seed(), TYPES, VERIFIED_GST_BY_CATEGORY, ApplianceType (+13 more)

### Community 7 - "ShopPartHelpController"
Cohesion: 0.05
Nodes (5): CreateShopPartHelpDto, ShopPartHelpContactDto, QuoteShopPartHelpDto, ShopPartHelpController, ShopPartHelpService

### Community 8 - "package.json"
Cohesion: 0.05
Nodes (56): author, description, devDependencies, eslint@^9.18.0, eslint-config-prettier@^10.0.1, @eslint/eslintrc@^3.2.0, jest@^30.0.0, mongodb-memory-server@^11.2.0 (+48 more)

### Community 10 - "booking.schema.ts"
Cohesion: 0.09
Nodes (27): mongoose, SparePartSchema, resolveTechnicianId(), SELF_PART_PLATFORM_FEE, JobSheetSaveBody, PART_INVENTORY_TRANSACTION_TYPES, PartInventoryTransaction, PartInventoryTransactionDocument (+19 more)

### Community 11 - "TechniciansService"
Cohesion: 0.06
Nodes (5): liveJobQuery(), RejectApplicationDto, TechniciansController, build(), TechniciansService

### Community 12 - "appliance.dto.ts"
Cohesion: 0.22
Nodes (16): CatalogApplianceQueryDto, CreateApplianceDto, DESCRIPTION_SECTION_TYPES, DescriptionFeatureDto, DescriptionSectionDto, DescriptionSectionTypeDto, DimensionDto, FilterApplianceDto (+8 more)

### Community 13 - "BookingsService"
Cohesion: 0.09
Nodes (9): BookingAuditContext, BookingChangeEventInput, BookingsService, statusRequiresTechnician(), isTechOccupyingStatus(), assertNotInPast(), isFixxerStaff(), SlotCheck (+1 more)

### Community 15 - "technician-schedule.ts"
Cohesion: 0.08
Nodes (34): TERMINAL_BOOKING_STATUSES, assertValidSlot(), cascade(), describeSlotClash(), formatServiceTime(), freeSlots(), holdingWindowsSorted(), holdsSlot() (+26 more)

### Community 16 - "UsersService"
Cohesion: 0.17
Nodes (6): bcrypt, @nestjs/jwt, AuthTokens, RefreshTokenDocument, isDuplicateKey(), UsersService

### Community 17 - "leads.service.ts"
Cohesion: 0.06
Nodes (16): CreateLeadDto, LeadsController, LeadsModule, LeadsService, Lead, LeadDocument, LeadSchema, LeadStatus (+8 more)

### Community 18 - "SettlementsService"
Cohesion: 0.08
Nodes (13): SettlementsController, AddSettlementAdjustmentDto, MarkSettlementPayableDto, PrepareSettlementsDto, ReconcileSettlementDto, RecordSettlementPaymentDto, RejectSettlementDto, businessDate() (+5 more)

### Community 19 - "technician-engine.ts"
Cohesion: 0.10
Nodes (38): assertAssignableTechnician(), assertAssignmentAccepted(), assertAvailabilityStatus(), assertBookingAssignable(), assertBookingStatusTransition(), assertCanAcceptAssignment(), assertCanClaimJob(), assertCanEditJobSheet() (+30 more)

### Community 20 - "TechnicianPartRequestsService"
Cohesion: 0.05
Nodes (11): CashReceiptDto, TechnicianPartRequestsController, CreateTechnicianPartRequestDto, TechnicianPartRequestListQueryDto, TechnicianPartRequestOperationDto, TechnicianPartRequestReasonDto, TechnicianPartRequestReturnDto, AdminPartRequestsController (+3 more)

### Community 21 - "TechnicianPlatformAdminController"
Cohesion: 0.07
Nodes (3): activeJobQuery(), TechnicianAdminService, TechnicianPlatformAdminController

### Community 22 - "class-validator"
Cohesion: 0.14
Nodes (3): class-transformer, class-validator, UpdateOpsSettingsDto

### Community 23 - "@nestjs/swagger"
Cohesion: 0.19
Nodes (11): @nestjs/common, @nestjs/core, @nestjs/passport, @nestjs/swagger, Roles(), ROLES_KEY, BRANCH_SCOPE_KEY, BranchScopeGuard (+3 more)

### Community 24 - "admin.controller.ts"
Cohesion: 0.12
Nodes (26): ActiveBodyDto, ArrivalDto, AssignTechnicianDto, AvailabilityDto, BookingIdDto, BookingSlotDto, BookingStatusDto, FixxerCodeDto (+18 more)

### Community 25 - "performance-summary.service.spec.ts"
Cohesion: 0.06
Nodes (58): @nestjs/mongoose, supertest, Feedback, FeedbackDocument, FeedbackSchema, ACTIVE_BOOKING_STATUSES, DateWindow, PerformanceSummaryGenerationStatus (+50 more)

### Community 26 - "CustomerAppliancesService"
Cohesion: 0.12
Nodes (3): AdminApplianceMappingsController, CustomerAppliancesController, CustomerAppliancesService

### Community 28 - "dependencies"
Cohesion: 0.05
Nodes (37): dependencies, axios@^1.16.1, bcrypt@^6.0.0, class-transformer@^0.5.1, class-validator@^0.15.1, cloudinary@^2.10.0, csv-parser@^3.2.0, @elastic/elasticsearch@^9.3.4 (+29 more)

### Community 29 - "appliance.schema.ts"
Cohesion: 0.12
Nodes (20): Appliance, ApplianceDocument, ApplianceSchema, DESCRIPTION_SECTION_TYPES, DescriptionFeature, DescriptionSection, DescriptionSectionType, DimensionSpec (+12 more)

### Community 30 - "elasticsearch"
Cohesion: 0.07
Nodes (32): container_name, environment, healthcheck, image, logging, ports, profiles, restart (+24 more)

### Community 32 - "email.service.ts"
Cohesion: 0.13
Nodes (17): RFC-2047, @azure/communication-email@^1.1.0, @azure/communication-email, AzureEmailService, buildMimeMessage(), EmailAttachment, EmailMessage, encodeAddress() (+9 more)

### Community 33 - "PartOrdersService"
Cohesion: 0.17
Nodes (7): allocateGrossDiscount(), inclusiveInvoiceBreakdown(), money(), isShopInvoicePosted(), isShopOrderCancellable(), PartOrdersService, PartOrder

### Community 34 - "CreateCheckoutDto"
Cohesion: 0.13
Nodes (4): CheckoutService, CheckoutQuoteDto, CreateCheckoutDto, InstallationOptionsQueryDto

### Community 36 - "booking.schema.ts"
Cohesion: 0.12
Nodes (25): AdditionalCharge, AdditionalChargeSchema, AddressData, AddressDataSchema, BOOKING_CHANGE_ACTOR_ROLES, BookingChangeHistoryEntry, BookingChangeHistoryEntrySchema, GpsLocation (+17 more)

### Community 37 - "GstService"
Cohesion: 0.10
Nodes (6): GstController, GstBreakdownDto, GstExtractDto, GstLineDto, GstModule, GstService

### Community 38 - "TechnicianAuthService"
Cohesion: 0.10
Nodes (5): TechnicianAuthController, TechnicianAuthService, OtpService, TokenService, OtpSessionDocument

### Community 40 - "build-shop-api-docx.py"
Cohesion: 0.16
Nodes (18): add_bottom_border(), add_code_block(), add_footer(), add_html_table(), add_method_heading(), add_rich_paragraph(), walk(), configure_styles() (+10 more)

### Community 41 - "scripts"
Cohesion: 0.06
Nodes (31): scripts, ac:merge, ac:pipeline, ac:scrape, ac:seed, ac:upload, ac:verify, build (+23 more)

### Community 43 - "app.module.ts"
Cohesion: 0.05
Nodes (23): AdminModule, AppModule, AuthModule, BookingsModule, CasePromiseModule, CasePromise, CasePromiseSchema, CustomerAppliancesModule (+15 more)

### Community 44 - "elasticsearch"
Cohesion: 0.09
Nodes (25): container_name, driver, environment, healthcheck, image, ports, volumes, interval (+17 more)

### Community 45 - "compilerOptions"
Cohesion: 0.08
Nodes (24): exclude, extends, compilerOptions, allowSyntheticDefaultImports, baseUrl, declaration, emitDecoratorMetadata, esModuleInterop (+16 more)

### Community 46 - "AuthService"
Cohesion: 0.19
Nodes (3): AuthService, LocalStrategy, UserDocument

### Community 47 - "checkout.service.ts"
Cohesion: 0.22
Nodes (12): InstallationOption, applianceToShopCard(), DELIVERY_CHARGE_RUPEES, discountPercent(), formatBrand(), INSTALLATION_CHARGES, paiseToRupees(), parseOfferDiscount() (+4 more)

### Community 48 - "upload-to-cloudinary.ts"
Cohesion: 0.14
Nodes (18): SEED_JSON, buildSkuIndex(), loadSeedProducts(), AcStockType, AcStockUploadFile, AcStockUploadItem, CloudinaryManifest, CloudinarySkuManifest (+10 more)

### Community 49 - "seed-appliances.ts"
Cohesion: 0.15
Nodes (22): applyPricing(), buildDescriptionSections(), buildHighlights(), buildProduct(), buildTechnicalDescription(), calcPrice(), coolingBtu(), DATA_JSON (+14 more)

### Community 50 - "fixxer-release.sh"
Cohesion: 0.22
Nodes (21): build_release(), current_release(), data_services(), deploy_app(), die(), HEALTH, health_check(), list_app() (+13 more)

### Community 51 - "verify-images.ts"
Cohesion: 0.12
Nodes (21): fileSha256(), ImageDimensions, ImageValidationOptions, ImageValidationResult, readDimensionsFromBuffer(), readImageDimensions(), validateImageFile(), buildVerifyReport() (+13 more)

### Community 53 - "checkout.service.ts"
Cohesion: 0.16
Nodes (8): InstallationService, ShopWishlist, ShopWishlistDocument, ShopWishlistItem, ShopWishlistItemSchema, ShopWishlistSchema, ShopProductType, WishlistService

### Community 55 - "technician-jobs.controller.ts"
Cohesion: 0.27
Nodes (5): PaymentMethodDto, CurrentUser, RequireActiveTechnician(), REQUIRE_ACTIVE_KEY, TechnicianGuard

### Community 56 - "cart.schema.ts"
Cohesion: 0.33
Nodes (6): ShopCart, ShopCartCoupon, ShopCartCouponSchema, ShopCartItem, ShopCartItemSchema, ShopCartSchema

### Community 57 - "PerformanceSummaryController"
Cohesion: 0.06
Nodes (12): @nestjs/schedule@^6.1.3, @nestjs/schedule, PerformanceSummaryController, PerformanceSummaryQueryDto, PerformanceSummaryScheduler, businessDateFromInstant(), isDuplicateKeyError(), parseBusinessDate() (+4 more)

### Community 58 - "CasePromiseController"
Cohesion: 0.09
Nodes (3): BranchScopedRequest, CasePromiseController, JobPaymentAdminController

### Community 59 - "scripts/seed-appliances.js"
Cohesion: 0.20
Nodes (15): buildDescription(), envPath, fs, buildHighlights(), buildProduct(), calcPrice(), main(), parseTon() (+7 more)

### Community 60 - "seed-5000-parts.js"
Cohesion: 0.14
Nodes (19): APPLIANCE_TYPES, BRANDS, COMMON_PART_CATEGORIES, generateDescription(), generateName(), generatePartNumber(), generatePrice(), generateSKU() (+11 more)

### Community 61 - "customer-booking.helpers.ts"
Cohesion: 0.17
Nodes (12): AWAITING_ASSIGNMENT, buildCustomerPricingSummary(), CUSTOMER_STATUS_STEPS, CustomerPricingSummary, CustomerStatusTone, CustomerStatusView, getCustomerStatusView(), pickUpcomingVisitSchedule() (+4 more)

### Community 62 - "create-part-order.dto.ts"
Cohesion: 0.20
Nodes (3): ApplianceOrderItemDto, ContactDataDto, OrderItemDto

### Community 64 - "JobSheetService"
Cohesion: 0.14
Nodes (4): JobCompletionService, presentCompletionBooking(), JobSheetService, collectPartsFromVisits()

### Community 65 - "steps"
Cohesion: 0.09
Nodes (22): name, runs-on, steps, timeout-minutes, concurrency, cancel-in-progress, group, jobs (+14 more)

### Community 66 - "technician-onboarding.service.ts"
Cohesion: 0.12
Nodes (8): OnboardingProgressHelper, OnboardingStatusResponse, AllowedPincode, AllowedPincodeDocument, AllowedPincodeSchema, PaymentOrder, PaymentOrderDocument, PaymentOrderSchema

### Community 67 - "shop.module.ts"
Cohesion: 0.13
Nodes (8): AppliancesModule, OffersModule, SHOP_SETTINGS_KEY, ShopSettings, ShopSettingsDocument, ShopSettingsSchema, ShopMaintenanceGuard, ShopSettingsService

### Community 68 - "scrape-product-images.ts"
Cohesion: 0.20
Nodes (18): downloadImage(), extFromUrl(), IMAGE_EXT, isImageFile(), listImageFiles(), normalizeImageUrl(), sleep(), skuImageDir() (+10 more)

### Community 70 - "booking.schema.ts"
Cohesion: 0.10
Nodes (15): OPS_PENDING_REASONS, OpsQueueScheduler, formatAge(), NEXT_ACTION, OpsOverdueRow, OpsPendingReason, OpsQueueService, REASON_PRIORITY (+7 more)

### Community 73 - "dotenv"
Cohesion: 0.17
Nodes (4): dotenv@^17.4.2, serviceablePincodes, dotenv, NON_OCCUPYING

### Community 74 - "seed-spare-parts-v2.js"
Cohesion: 0.12
Nodes (17): ApplianceType, applianceTypes, ApplianceTypeSchema, Brand, brands, BrandSchema, CategoryTree, CategoryTreeSchema (+9 more)

### Community 75 - "gst.service.ts"
Cohesion: 0.14
Nodes (26): findStateInAddressText(), FIXXER_SUPPLIER_STATE, GstCaller, InclusiveInvoiceLineInput, INDIAN_STATES, InvoiceClassificationType, InvoiceSupplyType, resolveInvoiceSupplyType() (+18 more)

### Community 76 - "money.service.ts"
Cohesion: 0.16
Nodes (6): MoneyModule, MoneyService, Receipt, RECEIPT_METHODS, ReceiptDocument, ReceiptSchema

### Community 78 - "seed-spare-parts.js"
Cohesion: 0.12
Nodes (15): ApplianceType, applianceTypes, ApplianceTypeSchema, Brand, BrandSchema, brandsData, CategoryTree, CategoryTreeSchema (+7 more)

### Community 79 - "bill-email.service.ts"
Cohesion: 0.08
Nodes (23): BillEmailService, BookingsController, BookingAddressDto, BookingProductDetailsDto, CreateBookingDto, buildInvoicePdf(), inr(), InvoicePdfInput (+15 more)

### Community 80 - "paths.ts"
Cohesion: 0.16
Nodes (27): getArg(), getArgNumber(), parseArgs(), ENV_PATH, IMAGES_ROOT, MANIFEST_JSON, PIPELINE_ROOT, STOCK_UPLOAD_JSON (+19 more)

### Community 81 - "settlement.ts"
Cohesion: 0.07
Nodes (23): adapt(), rootParentId(), usagesForBooking(), idStr(), isOidHex(), isPaidBooking(), isWarrantyClaim(), originalCoveredAt() (+15 more)

### Community 84 - "TechnicianEngineService"
Cohesion: 0.06
Nodes (18): BOOKING_AUDIT_FIELDS, BookingAuditActorRole, BookingAuditField, buildChangeEvent(), normalizeAuditValue(), omitTechnicianForbiddenBookingFields(), TECHNICIAN_OMIT_BOOKING_FIELDS, TechnicianEngineService (+10 more)

### Community 85 - "seed.js"
Cohesion: 0.17
Nodes (14): exceljs@^4.4.0, exceljs, cleanAndTransformRow(), COLUMN_MAP, defaultFilePath, excelCellValue(), ExcelJS, fs (+6 more)

### Community 86 - "ref_mongodb"
Cohesion: 0.12
Nodes (11): client, main(), { MongoClient }, windowForBusinessDate(), client, main(), { MongoClient }, windowForBusinessDate() (+3 more)

### Community 87 - "TechnicianDashboardController"
Cohesion: 0.19
Nodes (3): technicianIdQuery(), TechnicianDashboardController, TechnicianDashboardService

### Community 88 - "CartService"
Cohesion: 0.20
Nodes (5): cartLineId(), CartService, ShopCartDocument, applyDiscount(), money()

### Community 89 - "auth.controller.ts"
Cohesion: 0.28
Nodes (8): AuthTokenResponseDto, GoogleLoginDto, LoginDto, QuickLoginDto, RegisterDto, SendEmailOtpDto, VerifyEmailOtpDto, QuickLoginRateLimitGuard

### Community 90 - "seed-performance-test-data.ts"
Cohesion: 0.14
Nodes (17): BookingDoc, EarningDoc, EXPECTED_REPORT, ExpectedMetrics, FeedbackDoc, generateDayData(), main(), randEl() (+9 more)

### Community 92 - "ServicesService"
Cohesion: 0.10
Nodes (4): CreateServiceDto, ServiceSubCategoryDto, ServicesController, ServicesService

### Community 93 - "AddCartItemDto"
Cohesion: 0.27
Nodes (3): AddCartItemDto, ApplyCouponDto, UpdateCartItemDto

### Community 96 - "case-promise.dto.ts"
Cohesion: 0.16
Nodes (10): branchFilter(), CasePromiseService, CasePromiseQueryDto, CreateCasePromiseDto, UpdateCasePromiseDto, CASE_PROMISE_STATUSES, CASE_PROMISE_TYPES, CasePromiseDocument (+2 more)

### Community 97 - "job-sheet-defaults.ts"
Cohesion: 0.33
Nodes (8): addMonths(), blank(), buildJobSheetDefaults(), formatDate(), isGeneratedWarrantyDesc(), JobSheetPart, partLabel(), VISIT_CATEGORY

### Community 98 - "fixxer-code.ts"
Cohesion: 0.23
Nodes (12): sealCode(), assertFixxerCodeConfigured(), decryptFixxerCode(), encryptionKey(), FixxerCodeFields, fixxerCodeKey(), fixxerCodesMatch(), issueFixxerCode() (+4 more)

### Community 99 - "technician-platform.module.ts"
Cohesion: 0.08
Nodes (14): PerformanceSummaryModule, Notification, OtpSession, OtpSessionSchema, RefreshToken, RefreshTokenSchema, VerificationDocument, VerificationDocumentDocument (+6 more)

### Community 100 - "UpdateOrderBillDto"
Cohesion: 0.24
Nodes (3): BillLineItemDto, InvoiceSoldByDto, UpdateOrderBillDto

### Community 101 - "OffersService"
Cohesion: 0.06
Nodes (12): AdminOffersController, OffersController, OfferInput, OffersService, Offer, OFFER_AUDIENCES, OFFER_THEMES, OfferAudience (+4 more)

### Community 102 - "jest"
Cohesion: 0.22
Nodes (9): jest, collectCoverageFrom, coverageDirectory, moduleFileExtensions, rootDir, testEnvironment, testRegex, transform (+1 more)

### Community 103 - "VisitsService"
Cohesion: 0.10
Nodes (4): partsFromVisits(), VisitsService, Warranty, WarrantiesService

### Community 104 - "AppliancesService"
Cohesion: 0.15
Nodes (3): AppliancesService, ApplianceResponseDto, ShopService

### Community 106 - "fix-spare-part-unit-prices.js"
Cohesion: 0.27
Nodes (8): BRAND_LABEL, brandLabel(), CATEGORY_PART_NAMES, mongoose, pick(), run(), UNIT_PRICE_RUPEES, unitPaise()

### Community 107 - "feedback.service.spec.ts"
Cohesion: 0.24
Nodes (5): FeedbackModule, FEEDBACK_ELIGIBLE_STATUSES, FeedbackFollowUp, FeedbackFollowUpDocument, FeedbackFollowUpSchema

### Community 108 - "eslint.config.mjs"
Cohesion: 0.22
Nodes (8): @eslint/js@^9.18.0, eslint-plugin-prettier@^5.2.2, globals@^17.0.0, typescript-eslint@^8.20.0, @eslint/js, eslint-plugin-prettier, globals, typescript-eslint

### Community 109 - "auth.module.ts"
Cohesion: 0.22
Nodes (4): EmailOtpSession, EmailOtpSessionSchema, JwtStrategy, jwtSecret()

### Community 112 - "part-order.schema.ts"
Cohesion: 0.26
Nodes (10): ApplianceOrderItem, ApplianceOrderItemSchema, BillLineItem, BillLineItemSchema, InvoiceSoldBy, InvoiceSoldBySchema, OrderInvoiceData, OrderInvoiceDataSchema (+2 more)

### Community 114 - "EmailService"
Cohesion: 0.15
Nodes (3): EmailOtpService, EmailService, EmailOtpSessionDocument

### Community 115 - "nest-cli.json"
Cohesion: 0.29
Nodes (6): collection, compilerOptions, deleteOutDir, plugins, $schema, sourceRoot

### Community 117 - "seed-services.js"
Cohesion: 0.29
Nodes (5): mongoose, Service, SERVICES_DATA, ServiceSchema, SubCategorySchema

### Community 118 - "seed-appliances.js"
Cohesion: 0.33
Nodes (4): Appliance, applianceSchema, godrejACs, mongoose

### Community 122 - "seed-admin.js"
Cohesion: 0.40
Nodes (3): bcrypt, mongoose, UserSchema

### Community 127 - ".create"
Cohesion: 0.27
Nodes (3): getServiceNow(), assertValidCalendarDate(), isValidCalendarDate()

### Community 139 - "quality-checks.sh"
Cohesion: 0.53
Nodes (8): changed(), check_commits(), check_format(), check_secrets(), check_tests_hint(), fail(), quality-checks.sh script, warn()

### Community 143 - "seed-settlement-test-data.ts"
Cohesion: 0.36
Nodes (9): EarningDoc, main(), parseBusinessDate(), randEl(), randInt(), runCleanup(), runSeed(), TechDoc (+1 more)

### Community 144 - "SearchService"
Cohesion: 0.13
Nodes (5): @nestjs/elasticsearch@^11.1.0, @nestjs/elasticsearch, SearchModule, PARTS_INDEX, SearchService

### Community 158 - "ref_fs"
Cohesion: 0.38
Nodes (5): main(), MappingEntry, parseArgs(), PlanRow, validateEntry()

### Community 160 - "wishlist.dto.ts"
Cohesion: 0.27
Nodes (4): AddWishlistItemDto, SoftWishlistSnapshotDto, WishlistItemIdParams, WishlistItemRefDto

### Community 161 - "seed-shop-appliances.ts"
Cohesion: 0.33
Nodes (6): images, SeedItem, seedItems, seedShopAppliances(), ShopCategory, toApplianceDocument()

### Community 162 - "create-part-order.dto.ts"
Cohesion: 0.32
Nodes (3): plainText(), sanitizeContact(), CreatePartOrderDto

### Community 163 - "appliance-types.ts"
Cohesion: 0.40
Nodes (5): APPLIANCE_CATEGORIES, APPLIANCE_TYPE_ALIASES, ApplianceCategory, assertApplianceCategory(), resolveApplianceCategory()

### Community 169 - "shop-part-help.service.spec.ts"
Cohesion: 0.11
Nodes (8): PartOrdersModule, ShopPartHelpQueryDto, SHOP_PART_HELP_STATUSES, ShopPartHelpRequest, ShopPartHelpRequestDocument, ShopPartHelpRequestSchema, ShopPartHelpModule, USER_PUBLIC_POPULATE

### Community 170 - "image-urls.ts"
Cohesion: 0.60
Nodes (5): filterAndRankImageUrls(), imageContentKey(), isProductImageUrl(), isRejectedImageUrl(), upscaleMarketplaceImageUrl()

### Community 172 - "overrides"
Cohesion: 0.50
Nodes (4): overrides, mongodb, multer, proxy-addr

### Community 176 - "technician-onboarding.controller.ts"
Cohesion: 0.15
Nodes (8): paymentWebhookSecret(), webhookSecretMatches(), JobCompletionBodyDto, MapSerialDto, OnboardingCallDto, OnboardingEventDto, ReturnInventoryPartDto, UploadVerificationDocumentDto

## Knowledge Gaps
- **34 isolated node(s):** `FIXXER_LOCKED`, `CONTACTED`, `CONVERTED`, `IN_PROGRESS`, `NEW` (+29 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 1097 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **87 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `@nestjs/common` connect `@nestjs/swagger` to `bookings.service.ts`, `TechnicianDocument`, `spare-parts.service.ts`, `package.json`, `booking.schema.ts`, `appliance.dto.ts`, `technician-schedule.ts`, `UsersService`, `leads.service.ts`, `SearchService`, `technician-engine.ts`, `admin.controller.ts`, `performance-summary.service.spec.ts`, `dependencies`, `appliance.schema.ts`, `email.service.ts`, `CreateCheckoutDto`, `GstService`, `shop-part-help.service.spec.ts`, `app.module.ts`, `checkout.service.ts`, `technician-onboarding.controller.ts`, `checkout.service.ts`, `technician-jobs.controller.ts`, `PerformanceSummaryController`, `technician-onboarding.service.ts`, `shop.module.ts`, `booking.schema.ts`, `gst.service.ts`, `money.service.ts`, `bill-email.service.ts`, `app.controller.ts`, `TechnicianEngineService`, `CartService`, `auth.controller.ts`, `case-promise.dto.ts`, `technician-platform.module.ts`, `OffersService`, `feedback.service.spec.ts`, `auth.module.ts`, `.create`?**
  _High betweenness centrality (0.142) - this node is a cross-community bridge._
- **What connects `FIXXER_LOCKED`, `CONTACTED`, `CONVERTED` to the rest of the system?**
  _34 weakly-connected nodes found - possible missing edges._
- **Should `AdminController` be split into smaller, more focused modules?**
  _Cohesion score 0.13793103448275862 - nodes in this community are weakly interconnected._
- **Why does `mongoose` connect `booking.schema.ts` to `bookings.service.ts`, `TechnicianDocument`, `spare-parts.service.ts`, `package.json`, `TechniciansService`, `appliance.dto.ts`, `technician-schedule.ts`, `UsersService`, `leads.service.ts`, `@nestjs/swagger`, `performance-summary.service.spec.ts`, `dependencies`, `appliance.schema.ts`, `seed-shop-appliances.ts`, `booking.schema.ts`, `shop-part-help.service.spec.ts`, `app.module.ts`, `seed-allowed-pincodes.ts`, `checkout.service.ts`, `seed-appliances.ts`, `checkout.service.ts`, `cart.schema.ts`, `seed-5000-parts.js`, `technician-onboarding.service.ts`, `shop.module.ts`, `booking.schema.ts`, `dotenv`, `seed-spare-parts-v2.js`, `money.service.ts`, `seed-spare-parts.js`, `bill-email.service.ts`, `settlement.ts`, `TechnicianEngineService`, `seed.js`, `CartService`, `case-promise.dto.ts`, `technician-platform.module.ts`, `OffersService`, `fix-spare-part-unit-prices.js`, `feedback.service.spec.ts`, `auth.module.ts`, `part-order.schema.ts`, `seed-services.js`, `seed-appliances.js`, `seed-admin.js`?**
  _High betweenness centrality (0.139) - this node is a cross-community bridge._
- **Should `bookings.service.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.08219484882418814 - nodes in this community are weakly interconnected._
- **Why does `@nestjs/mongoose` connect `performance-summary.service.spec.ts` to `bookings.service.ts`, `TechnicianDocument`, `spare-parts.service.ts`, `package.json`, `booking.schema.ts`, `appliance.dto.ts`, `technician-schedule.ts`, `UsersService`, `leads.service.ts`, `dependencies`, `appliance.schema.ts`, `booking.schema.ts`, `shop-part-help.service.spec.ts`, `app.module.ts`, `checkout.service.ts`, `cart.schema.ts`, `technician-onboarding.service.ts`, `shop.module.ts`, `booking.schema.ts`, `money.service.ts`, `bill-email.service.ts`, `CartService`, `case-promise.dto.ts`, `technician-platform.module.ts`, `OffersService`, `feedback.service.spec.ts`, `auth.module.ts`, `part-order.schema.ts`?**
  _High betweenness centrality (0.060) - this node is a cross-community bridge._
- **Should `TechnicianDocument` be split into smaller, more focused modules?**
  _Cohesion score 0.10114942528735632 - nodes in this community are weakly interconnected._